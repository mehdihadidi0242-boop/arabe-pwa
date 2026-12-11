import { describe, expect, it } from 'vitest';
import {
  aReviser,
  JOURS_ACQUIS,
  joursDepuis,
  progression,
  serieDeRevisions,
} from '../src/domain/statistiques';
import type { Card } from '../src/domain/types';

// 2026-09-21 est un lundi.
const LUNDI = '2026-09-21';
const MARDI = '2026-09-22';
const MERCREDI = '2026-09-23';
describe('progression sur le programme', () => {
  const carte = (id: string, interval: number): Card => ({
    id: `exercice:${id}`,
    kind: 'exercice',
    refId: id,
    reps: 3,
    ef: 2.5,
    interval,
    due: '2026-10-01',
    lapses: 0,
    history: [],
  });

  it('compte comme acquis les exercices repousses au-dela du seuil', () => {
    const cartes = [carte('a', 30), carte('b', JOURS_ACQUIS), carte('c', 6)];
    expect(progression(cartes, 65)).toMatchObject({ acquis: 2, vus: 3, total: 65 });
  });

  it('calcule le pourcentage sur le programme entier, pas sur les exercices vus', () => {
    // Sinon, faire un seul exercice afficherait 100 %.
    expect(progression([carte('a', 30)], 65).pourcentage).toBe(2);
  });

  it('ne compte pas les cartes de darija', () => {
    const phrase: Card = { ...carte('p1', 40), id: 'phrase:p1', kind: 'phrase' };
    expect(progression([phrase], 65)).toMatchObject({ acquis: 0, vus: 0 });
  });

  it('supporte un programme vide sans diviser par zero', () => {
    expect(progression([], 0).pourcentage).toBe(0);
  });
});

describe('cartes a reviser', () => {
  const carte = (due: string): Card => ({
    id: `exercice:${due}`,
    kind: 'exercice',
    refId: due,
    reps: 1,
    ef: 2.5,
    interval: 1,
    due,
    lapses: 0,
    history: [],
  });

  it('compte les echues et les retards', () => {
    expect(aReviser([carte('2026-09-20'), carte(MARDI), carte('2026-09-30')], MARDI)).toBe(2);
  });
});

describe('jours ecoules', () => {
  it('compte l’ecart entre deux dates', () => {
    expect(joursDepuis(LUNDI, MERCREDI)).toBe(2);
    expect(joursDepuis(LUNDI, LUNDI)).toBe(0);
  });
});

describe('serie derivee des revisions', () => {
  const carte = (jours: string[]): Card => ({
    id: 'c',
    kind: 'exercice',
    refId: 'e',
    reps: jours.length,
    ef: 2.5,
    interval: 1,
    due: '2026-01-01',
    lapses: 0,
    history: jours.map((j) => ({ at: `${j}T18:00:00.000Z`, grade: 'good' as const, interval: 1 })),
  });

  it('compte les jours consecutifs en remontant depuis aujourd’hui', () => {
    const c = carte(['2026-03-10', '2026-03-11', '2026-03-12']);
    expect(serieDeRevisions([c], '2026-03-12')).toBe(3);
  });

  it('ne casse pas la serie quand rien n’a encore ete fait aujourd’hui', () => {
    // Sinon la serie tomberait a zero chaque matin au reveil.
    const c = carte(['2026-03-10', '2026-03-11']);
    expect(serieDeRevisions([c], '2026-03-12')).toBe(2);
  });

  it('s’arrete au premier jour manque', () => {
    const c = carte(['2026-03-08', '2026-03-10', '2026-03-11']);
    expect(serieDeRevisions([c], '2026-03-11')).toBe(2);
  });

  it('rend zero sans aucune revision', () => {
    expect(serieDeRevisions([], '2026-03-11')).toBe(0);
  });

  it('rend zero quand la derniere revision est trop ancienne', () => {
    const c = carte(['2026-03-01']);
    expect(serieDeRevisions([c], '2026-03-11')).toBe(0);
  });

  it('ne compte qu’une fois plusieurs revisions du meme jour', () => {
    const c = carte(['2026-03-11', '2026-03-11', '2026-03-11']);
    expect(serieDeRevisions([c], '2026-03-11')).toBe(1);
  });

  it('rassemble les jours de plusieurs cartes', () => {
    const a = carte(['2026-03-10']);
    const b = carte(['2026-03-11']);
    expect(serieDeRevisions([a, b], '2026-03-11')).toBe(2);
  });

  it('ignore une date d’historique illisible', () => {
    const c = carte(['2026-03-11']);
    const abime: Card = {
      ...c,
      history: [...c.history, { at: 'pas-une-date', grade: 'good', interval: 1 }],
    };
    expect(() => serieDeRevisions([abime], '2026-03-11')).not.toThrow();
    expect(serieDeRevisions([abime], '2026-03-11')).toBe(1);
  });
});
