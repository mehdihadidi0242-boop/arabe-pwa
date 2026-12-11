/**
 * Programme d'arabe standard.
 *
 * Les lecons sont livrees avec l'application, dans l'ordre ou elles doivent
 * etre suivies : chacune s'appuie sur la precedente. Ajouter une lecon
 * consiste a ecrire son fichier et a l'inscrire ici.
 */

import { alphabet1 } from './00-alphabet-1';
import { alphabet2 } from './00b-alphabet-2';
import { voyelles } from './00c-voyelles';
import { pronoms } from './00d-pronoms';
import { nombres } from './00e-nombres';
import { demonstratifs } from './00f-demonstratifs';
import { interrogation } from './00g-interrogation';
import { phraseVerbale } from './00h-phrase-verbale';
import { pluriel } from './00i-pluriel';
import { duel } from './00j-duel';
import { imperatif } from './00k-imperatif';
import { phraseNominale } from './01-phrase-nominale';
import { adjectif } from './02-adjectif';
import { accompli } from './03-accompli';
import { inaccompli } from './04-inaccompli';
import { cas } from './05-cas';
import { annexion } from './06-annexion';
import { connecteurs } from './07-connecteurs';
import { formesDerivees } from './08-formes-derivees';
import type { Exercice } from '../../domain/exercices';
import type { Chapitre, Lecon, Niveau } from './types';

export const LECONS: readonly Lecon[] = [
  // Bloc debutant. Tout ce qui suit supposait qu'on savait deja lire
  // l'arabe : c'etait un trou, signale par quelqu'un qui voulait faire
  // essayer l'application a un ami de niveau zero.
  alphabet1,
  alphabet2,
  voyelles,
  pronoms,
  nombres,
  demonstratifs,
  // Grammaire.
  phraseNominale,
  adjectif,
  interrogation,
  accompli,
  inaccompli,
  imperatif,
  phraseVerbale,
  pluriel,
  duel,
  cas,
  annexion,
  connecteurs,
  formesDerivees,
];

/**
 * Programme annonce a l'utilisateur.
 *
 * Il double volontairement la liste des lecons : c'est lui qui permet
 * d'afficher « lecon 3 sur 8 » et de montrer la suite du parcours avant
 * qu'elle soit ecrite. Un test verifie que les deux restent d'accord.
 */
export const PROGRAMME: readonly { ordre: number; titre: string; disponible: boolean }[] =
  LECONS.map((lecon) => ({ ordre: lecon.ordre, titre: lecon.titre, disponible: true }));

/** Lecon par identifiant. */
export function leconParId(id: string): Lecon | undefined {
  return LECONS.find((lecon) => lecon.id === id);
}

/** Exercice par identifiant, toutes lecons confondues. */
export function exerciceParId(id: string): Exercice | undefined {
  for (const lecon of LECONS) {
    const trouve = lecon.exercices.find((exercice) => exercice.id === id);
    if (trouve) return trouve;
  }
  return undefined;
}

/** Tous les exercices du programme, dans l'ordre des lecons. */
export function tousLesExercices(): Exercice[] {
  return LECONS.flatMap((lecon) => lecon.exercices);
}

/**
 * Les chapitres, dans l'ordre ou ils se suivent.
 *
 * Ils remplacent le decoupage par jour. Une seance imposee — trente minutes
 * le lundi, une heure le dimanche — suppose une routine, punit un jour
 * manque, et dit a un adulte quand travailler. Un chapitre sur lequel on
 * clique ne suppose rien, et laisse quelqu'un de niveau zero commencer par
 * l'ecriture pendant qu'un autre va droit aux verbes.
 *
 * Le niveau est celui du CECRL, emprunte et non invente : plusieurs
 * certifications d'arabe rendent leur resultat dans cette echelle, si bien
 * que « A1 » veut dire quelque chose hors d'ici.
 */
export const CHAPITRES: readonly {
  id: Chapitre;
  titre: string;
  resume: string;
}[] = [
  {
    id: 'ecriture',
    titre: 'Lire et écrire',
    resume: 'L’alphabet et les voyelles. Le point de départ si tu ne lis pas l’arabe.',
  },
  {
    id: 'premiers-mots',
    titre: 'Premiers mots',
    resume: 'Les pronoms et les nombres : de quoi faire une phrase et lire un prix.',
  },
  {
    id: 'phrase',
    titre: 'La phrase simple',
    resume: 'Dire « X est Y » sans verbe, et accorder l’adjectif.',
  },
  {
    id: 'verbe',
    titre: 'Le verbe',
    resume: 'Le passé et le présent, et la façon dont l’arabe les construit.',
  },
  {
    id: 'nombre',
    titre: 'Un, deux, plusieurs',
    resume: 'Le pluriel — brisé le plus souvent — et la forme réservée à exactement deux.',
  },
  {
    id: 'cas-et-liens',
    titre: 'Cas et liens',
    resume: 'Les terminaisons qui disent la fonction, et le rapport d’annexion.',
  },
  {
    id: 'construction',
    titre: 'Construire un texte',
    resume: 'Les connecteurs logiques et les formes dérivées du verbe.',
  },
];

/** Les lecons d'un chapitre, dans l'ordre du programme. */
export function leconsDuChapitre(chapitre: Chapitre): Lecon[] {
  return LECONS.filter((lecon) => lecon.chapitre === chapitre).sort(
    (a, b) => a.ordre - b.ordre,
  );
}

/** Niveau d'un chapitre : celui de ses lecons, qui le partagent toutes. */
export function niveauDuChapitre(chapitre: Chapitre): Niveau | null {
  return leconsDuChapitre(chapitre)[0]?.niveau ?? null;
}

/** Les niveaux presents dans le programme, du plus bas au plus haut. */
export function niveauxDuProgramme(): Niveau[] {
  const ordre: Niveau[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const presents = new Set(LECONS.map((lecon) => lecon.niveau));
  return ordre.filter((niveau) => presents.has(niveau));
}
