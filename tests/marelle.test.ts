import { describe, expect, it } from 'vitest';

import { LECONS } from '../src/data/lecons';
import { melangerStable } from '../src/domain/exercices';
import {
  dispositionComplete,
  dispositionMarelle,
  numeroDeCase,
  ordreDesCases,
} from '../src/domain/marelle';

describe('dispositionMarelle', () => {
  it('ne rend rien pour zero proposition', () => {
    expect(dispositionMarelle(0)).toEqual([]);
    expect(dispositionMarelle(-3)).toEqual([]);
  });

  it('empile les deux premieres propositions une par rangee', () => {
    expect(dispositionMarelle(2)).toEqual([[0], [1]]);
  });

  it('reprend la silhouette classique : 1, 2, 3, puis 4-5 cote a cote', () => {
    expect(dispositionMarelle(5)).toEqual([[0], [1], [2], [3, 4]]);
  });

  it('poursuit avec 6 seule, puis 7-8 cote a cote', () => {
    expect(dispositionMarelle(8)).toEqual([[0], [1], [2], [3, 4], [5], [6, 7]]);
  });

  it('ferme une paire incomplete en case seule', () => {
    // Sans cela, la derniere rangee montrerait une case vide, sur laquelle on
    // pourrait croire qu'il faut sauter.
    expect(dispositionMarelle(4)).toEqual([[0], [1], [2], [3]]);
    expect(dispositionMarelle(7)).toEqual([[0], [1], [2], [3, 4], [5], [6]]);
  });

  it('repete le motif au-dela de huit cases', () => {
    const rangees = dispositionMarelle(14);
    expect(dispositionComplete(rangees, 14)).toBe(true);
    expect(rangees).toEqual([[0], [1], [2], [3, 4], [5], [6, 7], [8], [9], [10], [11, 12], [13]]);
  });

  it('couvre chaque proposition exactement une fois, a toute taille', () => {
    for (let n = 1; n <= 40; n += 1) {
      expect(dispositionComplete(dispositionMarelle(n), n)).toBe(true);
    }
  });

  it('garde les propositions dans l’ordre, de la terre vers le ciel', () => {
    expect(dispositionMarelle(8).flat()).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
  });

  it('ne met jamais plus de deux cases par rangee', () => {
    for (let n = 1; n <= 40; n += 1) {
      for (const rangee of dispositionMarelle(n)) {
        expect(rangee.length).toBeGreaterThanOrEqual(1);
        expect(rangee.length).toBeLessThanOrEqual(2);
      }
    }
  });

  it('tient tous les exercices a choix du programme', () => {
    // C'est la garantie utile : aucun exercice reel ne doit produire un
    // plateau incomplet.
    const qcm = LECONS.flatMap((l) => l.exercices).filter((e) => e.type === 'qcm');
    expect(qcm.length).toBeGreaterThan(0);
    for (const exercice of qcm) {
      if (exercice.type !== 'qcm') continue;
      const rangees = dispositionMarelle(exercice.options.length);
      expect(dispositionComplete(rangees, exercice.options.length)).toBe(true);
      // La bonne reponse doit etre atteignable.
      expect(rangees.flat()).toContain(exercice.bonne);
    }
  });
});

describe('numeroDeCase', () => {
  it('compte a partir de un, comme a la craie', () => {
    expect(numeroDeCase(0)).toBe(1);
    expect(numeroDeCase(7)).toBe(8);
  });
});

describe('dispositionComplete', () => {
  it('refuse une proposition oubliee', () => {
    expect(dispositionComplete([[0], [1]], 3)).toBe(false);
  });

  it('refuse une proposition en double', () => {
    expect(dispositionComplete([[0], [0]], 2)).toBe(false);
  });

  it('refuse un index hors des propositions', () => {
    expect(dispositionComplete([[0], [5]], 2)).toBe(false);
  });
});

describe('ordreDesCases', () => {
  const propositions = ['الطَّالِبُ الْكَبِيرُ', 'الطَّالِبُ كَبِيرٌ', 'طَالِبٌ كَبِيرٌ'];

  it('garde pour chaque case l’index d’origine de son texte', () => {
    // C'est l'invariant dont depend toute la correction : une case qui
    // afficherait un texte et renverrait l'index d'un autre marquerait
    // fausses des reponses justes, sans rien signaler.
    for (const graine of ['pn-1', 'pn-2', 'adj-4', 'x', '']) {
      for (const c of ordreDesCases(propositions, graine, melangerStable)) {
        expect(propositions[c.index]).toBe(c.texte);
      }
    }
  });

  it('rend chaque proposition une fois et une seule', () => {
    const cases = ordreDesCases(propositions, 'pn-1', melangerStable);
    expect(cases).toHaveLength(propositions.length);
    expect(new Set(cases.map((c) => c.index)).size).toBe(propositions.length);
  });

  it('rend le meme plateau a chaque appel, pour la meme graine', () => {
    const a = ordreDesCases(propositions, 'pn-1', melangerStable);
    const b = ordreDesCases(propositions, 'pn-1', melangerStable);
    expect(a).toEqual(b);
  });

  it('ne laisse pas la bonne reponse toujours au meme rang', () => {
    // Sans melange, plusieurs exercices avaient leur bonne reponse au rang 1,
    // et on finissait par retenir la position plutot que la langue.
    const rangs = new Set<number>();
    for (const exercice of LECONS.flatMap((l) => l.exercices)) {
      if (exercice.type !== 'qcm') continue;
      const cases = ordreDesCases(exercice.options, exercice.id, melangerStable);
      rangs.add(cases.findIndex((c) => c.index === exercice.bonne));
    }
    expect(rangs.size).toBeGreaterThan(1);
  });

  it('tient une liste vide sans broncher', () => {
    expect(ordreDesCases([], 'x', melangerStable)).toEqual([]);
  });
});
