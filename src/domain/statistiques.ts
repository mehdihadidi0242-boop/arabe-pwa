/**
 * Calculs de l'ecran Suivi, en fonctions pures.
 *
 * Tout se deduit des seances deja enregistrees et des cartes : rien n'est
 * compte a part, il n'y a donc pas de compteur a maintenir en coherence avec
 * la realite. Ces fonctions ne touchent ni a la base ni a l'horloge — le jour
 * courant leur est toujours passe en argument, pour qu'elles restent
 * testables.
 */

import { ajouterJours, ecartJours, jourISO } from './dates';
import type { Card, ISODate } from './types';

/** Seuil au-dela duquel un exercice est considere comme acquis. */
export const JOURS_ACQUIS = 21;

/**
 * Jours ou un exercice a ete revu, d'apres l'historique des cartes.
 *
 * Remplace le comptage par seance : les seances du jour ont disparu avec le
 * planning impose, et plus rien n'enregistre de minutes. L'historique des
 * cartes, lui, est ecrit a chaque reponse et ne depend d'aucun horaire.
 *
 * La date est prise en heure **locale** : une revision du soir ne doit pas
 * compter pour le lendemain parce que l'heure universelle a change de jour.
 */
export function joursTravailles(cartes: readonly Card[]): Set<ISODate> {
  const jours = new Set<ISODate>();
  for (const carte of cartes) {
    for (const revision of carte.history) {
      const quand = new Date(revision.at);
      if (!Number.isNaN(quand.getTime())) jours.add(jourISO(quand));
    }
  }
  return jours;
}

/**
 * Nombre de jours consecutifs travailles, en remontant depuis aujourd'hui.
 *
 * Le jour en cours ne casse pas la serie tant qu'il n'est pas fini : si rien
 * n'a encore ete fait aujourd'hui, on repart d'hier. Sans cela, la serie
 * tomberait a zero chaque matin au reveil.
 */
export function serieDeRevisions(
  cartes: readonly Card[],
  aujourdhui: ISODate = jourISO(),
): number {
  const travailles = joursTravailles(cartes);

  let jour = travailles.has(aujourdhui) ? aujourdhui : ajouterJours(aujourdhui, -1);
  let compte = 0;

  while (travailles.has(jour)) {
    compte += 1;
    jour = ajouterJours(jour, -1);
  }
  return compte;
}

export interface Progression {
  /** Exercices dont l'intervalle a depasse le seuil d'acquisition. */
  acquis: number;
  /** Exercices deja rencontres au moins une fois. */
  vus: number;
  /** Exercices que compte le programme. */
  total: number;
  /** Part acquise, de 0 a 100. */
  pourcentage: number;
}

/**
 * Avancement sur les exercices du programme.
 *
 * Un exercice est dit acquis quand la repetition espacee l'a repousse a plus
 * de trois semaines : c'est le signe qu'il ne resiste plus.
 */
export function progression(cartes: readonly Card[], totalExercices: number): Progression {
  const exercices = cartes.filter((c) => c.kind === 'exercice');
  const acquis = exercices.filter((c) => c.interval >= JOURS_ACQUIS).length;

  return {
    acquis,
    vus: exercices.length,
    total: totalExercices,
    pourcentage: totalExercices > 0 ? Math.round((acquis / totalExercices) * 100) : 0,
  };
}

/** Cartes echues aujourd'hui ou en retard. */
export function aReviser(cartes: readonly Card[], aujourdhui: ISODate = jourISO()): number {
  return cartes.filter((c) => c.due <= aujourdhui).length;
}

/** Chiffres du bilan hebdomadaire. */
/** Nombre de jours depuis une date, pour les libelles. */
export function joursDepuis(date: ISODate, aujourdhui: ISODate = jourISO()): number {
  return ecartJours(date, aujourdhui);
}
