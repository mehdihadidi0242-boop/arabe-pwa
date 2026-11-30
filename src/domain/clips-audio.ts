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

/** Vrai si le texte contient de l'arabe, et vaut donc d'etre prononce. */
export function contientArabe(texte: string): boolean {
  return /[؀-ۿ]/u.test(texte);
}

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
    if (texte === '' || !contientArabe(texte)) return;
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
          const bonne = exercice.options[exercice.bonne];
          if (bonne !== undefined) ajouter(bonne, lecon.id);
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
