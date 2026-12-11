/**
 * Pack de voix : quels textes sont prononces, et sous quel nom de fichier.
 *
 * L'application ne se sert plus de la synthese du telephone. Elle joue des
 * fichiers audio livres avec elle. Ce choix vient d'un echec concret : sur un
 * Samsung Galaxy S20 FE, le systeme exposait quatre-vingt-sept voix et pas une
 * en arabe, et aucun reglage n'y a rien change. Une application qui ne sait
 * pas prononcer sur l'appareil de la personne qui l'utilise ne sert a rien.
 *
 * Des fichiers reglent cela definitivement : meme son sur tous les appareils,
 * aucun reglage a faire, et le mode hors connexion marche par construction
 * puisque les clips sont precaches comme le reste.
 *
 * Ce module est **partage par le generateur et l'application**. C'est
 * volontaire : si chacun calculait les noms de fichiers de son cote, une
 * divergence d'un caractere produirait des clips introuvables, et la panne
 * serait silencieuse — un bouton muet, sans erreur. Ici, ils ne peuvent pas
 * etre d'accord a moitie.
 */

import { LECONS } from '../data/lecons';
import { MARQUE_TROU } from './exercices';
import type { Lecon } from '../data/lecons/types';

/** Dossier des clips dans le site construit. */
export const DOSSIER_CLIPS = 'audio';

/**
 * Extension des clips.
 *
 * AAC dans un conteneur MP4 : lu par tous les navigateurs, la ou Opus dans
 * un Ogg laisse Safari de cote. A ce volume, le gain de taille d'Opus ne
 * valait pas une incompatibilite.
 */
export const EXTENSION_CLIP = 'm4a';

/** Un texte a prononcer, avec ce qu'il faut pour le retrouver. */
export interface Clip {
  /** Texte arabe vocalise, tel qu'il sera donne au synthetiseur. */
  texte: string;
  /** Nom de fichier, sans dossier ni extension. */
  nom: string;
  /** Lecon d'ou il vient, pour les messages du generateur. */
  lecon: string;
}

/**
 * Empreinte FNV-1a 64 bits, en hexadecimal.
 *
 * Le nom d'un clip derive de son texte, et non de son rang : ajouter une
 * lecon ne doit pas renommer les clips des autres, sinon chaque ajout
 * invaliderait tout le cache des telephones et ferait retelecharger le pack
 * entier. Une empreinte non cryptographique suffit : on nomme des fichiers,
 * on ne signe rien.
 */
export function empreinte(texte: string): string {
  const octets = new TextEncoder().encode(texte.normalize('NFC'));

  // Deux passes 32 bits aux amorces differentes, mises bout a bout. Un seul
  // mot de 32 bits laisserait une chance de collision de l'ordre du
  // milliardieme par paire, ce qui est peu mais se paierait en clip muet ;
  // deux mots rendent le risque nul a notre echelle. Ecrire un FNV 64 bits a
  // la main demanderait une multiplication 64 bits simulee, bien plus facile
  // a casser sans s'en apercevoir que ces deux boucles.
  return mot(octets, 0x811c_9dc5) + mot(octets, 0x01000193);
}

/** Une passe FNV-1a 32 bits, rendue en huit chiffres hexadecimaux. */
function mot(octets: Uint8Array, amorce: number): string {
  let h = amorce;
  for (const octet of octets) {
    h ^= octet;
    // imul garde les 32 bits de poids faible du produit, ce que la
    // multiplication ordinaire perdrait en passant par le flottant.
    h = Math.imul(h, 0x0100_0193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

/** Nom de fichier d'un texte, sans dossier ni extension. */
export function nomClip(texte: string): string {
  return empreinte(normaliserPourClip(texte));
}

/** Chemin du clip, relatif a la racine du site. */
export function cheminClip(texte: string): string {
  return `${DOSSIER_CLIPS}/${nomClip(texte)}.${EXTENSION_CLIP}`;
}

/**
 * Forme retenue d'un texte avant de le prononcer et de le nommer.
 *
 * Les espaces sont uniformises pour que deux ecritures du meme texte ne
 * produisent pas deux clips identiques sous deux noms. En revanche les
 * voyelles sont **conservees** : ce sont elles qui disent au synthetiseur
 * comment prononcer, et les retirer donnerait une lecture devinee.
 */
export function normaliserPourClip(texte: string): string {
  return texte.normalize('NFC').replace(/\s+/gu, ' ').trim();
}

/** Vrai si le texte contient de l'arabe. */
export function contientArabe(texte: string): boolean {
  return /[؀-ۿ]/u.test(texte);
}

/**
 * Vrai si le texte contient au moins une **lettre** arabe.
 *
 * Plus exigeant que `contientArabe`, qui accepte tout le bloc Unicode —
 * signes de voyelle, tatweel et chiffres indo-arabes compris. Un texte qui
 * n'a que cela n'est pas prononçable : « ـَ ـِ ـُ » est une liste de signes,
 * et « ٢ ٥ ٩ » serait lu comme le nombre deux cent cinquante-neuf.
 *
 * Mesure faite sur le programme : huit clips tombaient dans ce cas, dont
 * trois dataient d'avant le bloc debutant.
 */
export function contientLettreArabe(texte: string): boolean {
  // Les lettres, en laissant de cote le tatweel (U+0640), les diacritiques
  // (U+064B–U+065F) et les chiffres (U+0660–U+0669).
  return /[ء-ؿف-يٮ-ۓۺ-ۿ]/u.test(texte);
}

/** Tanwin damma, la finale du nominatif indefini. */
const TANWIN_DAMMA = 'ٌ';

/**
 * Vrai si la voix connue se trompe sur la finale de ce texte.
 *
 * Defaut mesure sur la voix livree : le tanwin damma est rendu comme un
 * tanwin kasra — « kabiratin » la ou il faut « kabiratun ». Verifie au
 * spectre sur trois clips, dont les finales mesurent 2000 a 2700 Hz au second
 * formant quand un /u/ arrondi doit tomber sous 1100.
 *
 * Ce n'est pas corrigeable par le texte : Piper ne voit que des phonemes, et
 * eSpeak lui livre deja la bonne suite — les orthographes alternatives
 * produisent exactement la meme entree. Il faudrait changer de voix.
 *
 * En attendant, mieux vaut le dire a l'endroit precis ou ca s'entend que de
 * laisser quelqu'un s'entrainer sur une finale fausse. Avertir partout serait
 * du bruit : trente clips sur cent dix-huit sont concernes, et ce sont ceux
 * des lecons 1 et 2.
 */
export function finaleMalPrononcee(texte: string): boolean {
  return normaliserPourClip(texte).endsWith(TANWIN_DAMMA);
}

/** Explication complete, pour l'ecran « À propos ». */
export const AVERTISSEMENT_FINALE =
  'La voix se trompe sur la finale : elle dit « -in » là où le nominatif ' +
  'indéfini demande « -un ». Fie-toi à la translittération écrite, pas à ' +
  'ce que tu entends, pour la dernière voyelle.';

/**
 * Version courte, pour les ecrans ou l'on s'entraine.
 *
 * Dans « À voix haute », huit phrases sur dix sont concernees : les attributs
 * sont au nominatif indefini, c'est le sujet des deux premieres lecons. Un
 * pave encadre y serait donc permanent, et un avertissement permanent cesse
 * d'etre lu. Une ligne suffit, l'explication vit dans « À propos ».
 */
export const AVERTISSEMENT_FINALE_COURT =
  'Finale : la voix dit « -in », lis « -un ». Fie-toi à l’écrit.';

/**
 * Tous les textes a prononcer, sans doublon, dans un ordre stable.
 *
 * On ne prononce que ce qu'on pourrait vouloir repeter a voix haute : les
 * exemples, les phrases du bloc de lecture, et la reponse de reference des
 * exercices — entendre la bonne forme apres s'etre trompe est la moitie de
 * l'interet. Les consignes et les explications restent du francais ecrit.
 */
export function clipsDesLecons(lecons: readonly Lecon[] = LECONS): Clip[] {
  const vus = new Map<string, Clip>();

  const ajouter = (brut: string, lecon: string): void => {
    const texte = normaliserPourClip(brut);
    // Il faut une vraie lettre : un texte fait de seuls signes de voyelle ou
    // de chiffres produirait un enregistrement qui ne veut rien dire.
    if (texte === '' || !contientLettreArabe(texte)) return;
    // Un enonce a trou se lirait « ___ » : il n'a de sens qu'ecrit.
    if (texte.includes(MARQUE_TROU)) return;

    const nom = empreinte(texte);
    if (!vus.has(nom)) vus.set(nom, { texte, nom, lecon });
  };

  for (const lecon of lecons) {
    if (lecon.titreAr) ajouter(lecon.titreAr, lecon.id);

    for (const section of lecon.sections) {
      if (section.type === 'exemples') {
        for (const item of section.items) ajouter(item.ar, lecon.id);
      }
    }

    for (const exemple of lecon.aVoixHaute) ajouter(exemple.ar, lecon.id);

    for (const exercice of lecon.exercices) {
      switch (exercice.type) {
        case 'saisie':
        case 'trou': {
          // La reponse de reference seulement : les variantes acceptees
          // disent la meme chose et doubleraient le pack pour rien.
          const reference = exercice.reponses[0];
          if (reference !== undefined) ajouter(reference, lecon.id);
          break;
        }
        case 'qcm': {
          // Toutes les propositions, pas seulement la bonne.
          //
          // N'enregistrer que la bonne avait deux consequences, et la seconde
          // est grave : les autres cases restaient muettes, et surtout la
          // case qui parlait **etait** la reponse. Le jeu se resolvait sans
          // lire une lettre d'arabe. Choisir entre deux formes proches se
          // fait autant a l'oreille qu'a l'oeil, ce qui suppose de pouvoir
          // ecouter les deux.
          for (const option of exercice.options) ajouter(option, lecon.id);
          break;
        }
        case 'ordre':
          ajouter(exercice.segments.join(' '), lecon.id);
          break;
      }
    }
  }

  return [...vus.values()];
}
