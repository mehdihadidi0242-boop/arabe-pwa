/**
 * Lecture a voix haute : joue un clip du pack, sinon tente la synthese.
 *
 * Ce module remplace l'usage direct de la synthese du telephone. Le motif est
 * dans src/domain/clips-audio.ts : un appareil peut parfaitement n'exposer
 * aucune voix arabe, et il n'y a alors aucun reglage a conseiller.
 *
 * L'ordre compte. Le clip d'abord : il existe pour tous les textes du
 * programme, il sonne pareil partout, et il est precache donc disponible hors
 * connexion. La synthese ensuite, pour ce que le pack ne couvre pas — une
 * phrase du carnet de darija, un texte importe. Si les deux manquent, on le
 * dit, une fois, au lieu de laisser un bouton muet.
 *
 * Un point qui a deja coute cher : **le bouton n'est jamais desactive**. Une
 * version precedente le cachait quand aucune voix n'etait trouvee, ce qui
 * rendait la fonction introuvable pour qui en avait justement besoin. Mieux
 * vaut un bouton qui explique son echec qu'un bouton absent.
 */

import { cheminClip, clipsDesLecons, nomClip } from '../domain/clips-audio';
import { prononcer as prononcerParSynthese, arreterLecture as arreterSynthese } from './synthese';

export interface OptionsLecture {
  /** 1 pour le debit normal, moins pour ralentir. */
  vitesse?: number;
  surFin?: () => void;
  /** Appele avec un message lisible quand rien n'a pu etre prononce. */
  surErreur?: (message: string) => void;
}

/** Lecture en cours, pour pouvoir la couper avant d'en lancer une autre. */
let enCours: HTMLAudioElement | null = null;

/**
 * Clips du programme dont la lecture a echoue.
 *
 * Ne contient que des textes qui **devaient** avoir un enregistrement : un
 * texte hors programme qui n'en a pas n'est pas une anomalie, c'est le cas
 * normal pour le carnet de darija. Les confondre faisait annoncer un pack
 * incomplet au premier mot de darija ecoute — defaut trouve en testant, pas
 * en relisant.
 */
const echecsDuPack = new Set<string>();

/** Noms de clips attendus, calcules une fois. */
let attendus: Set<string> | null = null;

/** Vrai si le texte fait partie du programme, et a donc un enregistrement. */
function duProgramme(texte: string): boolean {
  attendus ??= new Set(clipsDesLecons().map((clip) => clip.nom));
  return attendus.has(nomClip(texte));
}

/** Vrai si au moins un enregistrement du programme a manque. */
export function packIncomplet(): boolean {
  return echecsDuPack.size > 0;
}

/** Nombre d'enregistrements du programme qui ont manque. */
export function clipsManquants(): number {
  return echecsDuPack.size;
}

/** Arrete toute lecture en cours, clip ou synthese. */
export function arreterLecture(): void {
  if (enCours) {
    enCours.pause();
    // Remettre a zero : sans cela, un reappui reprendrait au milieu.
    enCours.currentTime = 0;
    enCours = null;
  }
  arreterSynthese();
}

/**
 * Prononce un texte arabe.
 *
 * Rien n'est renvoye : la lecture d'un fichier est asynchrone, et un booleen
 * rendu tout de suite mentirait sur ce qui s'est passe. L'issue arrive par
 * `surFin` ou `surErreur`.
 */
export function prononcer(texte: string, options: OptionsLecture = {}): void {
  const propre = texte.trim();
  if (propre === '') return;

  arreterLecture();

  // Un texte hors programme n'a pas de clip : aller le chercher produirait
  // une requete perdue et un 404 a chaque appui.
  if (!duProgramme(propre)) {
    replier(propre, options);
    return;
  }

  const chemin = cheminClip(propre);
  if (echecsDuPack.has(chemin)) {
    replier(propre, options);
    return;
  }

  // Resolution contre l'adresse du document : l'application est servie depuis
  // un sous-dossier sur GitHub Pages, et un chemin absolu la chercherait a la
  // racine du domaine.
  const audio = new Audio(new URL(chemin, document.baseURI).href);
  audio.playbackRate = options.vitesse ?? 1;
  enCours = audio;

  audio.addEventListener('ended', () => {
    if (enCours === audio) enCours = null;
    options.surFin?.();
  });

  // Un clip absent ou illisible : on le note pour ne pas repasser par le
  // reseau au prochain appui, et on tente la synthese.
  audio.addEventListener('error', () => {
    echecsDuPack.add(chemin);
    if (enCours === audio) enCours = null;
    replier(propre, options);
  });

  void audio.play().catch(() => {
    // Lecture refusee par le navigateur — en pratique, un appel qui ne vient
    // pas d'un geste de l'utilisateur. La synthese se heurterait au meme
    // refus, mais le dire reste plus utile que se taire.
    if (enCours === audio) enCours = null;
    options.surErreur?.(
      'La lecture a été refusée par le navigateur. Touche à nouveau le bouton.',
    );
  });
}

/** Tente la synthese du systeme, et explique si elle manque aussi. */
function replier(texte: string, options: OptionsLecture): void {
  const lu = prononcerParSynthese(texte, {
    ...(options.vitesse === undefined ? {} : { vitesse: options.vitesse }),
    ...(options.surFin === undefined ? {} : { surFin: options.surFin }),
  });

  if (!lu) {
    options.surErreur?.(
      'Cette phrase n’a pas d’enregistrement, et l’appareil ne sait pas ' +
        'prononcer l’arabe. Les phrases des leçons, elles, sont lues.',
    );
  }
}
