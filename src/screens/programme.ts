/**
 * Ecran « Programme » : les chapitres, qu'on ouvre quand on veut.
 *
 * Il remplace la seance du jour. Celle-ci imposait trente minutes le lundi et
 * une heure le dimanche : elle supposait une routine, punissait un jour
 * manque, et disait a un adulte quand travailler. Un index de chapitres ne
 * suppose rien — un debutant commence par l'ecriture pendant qu'un autre va
 * droit aux verbes.
 *
 * Une chose reste pourtant en tete d'ecran : **ce qui revient**. Elle
 * ressemble a un planning, elle n'en est pas un. Un planning dit quand
 * travailler ; la repetition espacee dit ce que la memoire est en train de
 * perdre. C'est elle qui fait la difference entre une application qu'on
 * utilise et une application qui enseigne, et la retirer aurait vide le
 * projet de sa substance.
 */

import { naviguer } from '../app/routeur';
import type { Ecran } from '../app/ecran';
import { fileDuJourPour } from '../data/cartes';
import { CHAPITRES, leconsDuChapitre, niveauDuChapitre } from '../data/lecons';
import type { Lecon, Niveau } from '../data/lecons/types';
import { etatDuProgramme, type AvancementLecon } from '../data/progres';
import { jourISO } from '../domain/dates';
import { el, remplacer } from '../ui/dom';

/** Ce que chaque niveau promet, en une ligne. */
const PROMESSES: Partial<Record<Niveau, string>> = {
  A1: 'Lire l’alphabet, se présenter, compter, faire une phrase simple.',
  A2: 'Conjuguer, relier des idées, lire une phrase construite.',
};

export function ecranProgramme(): Ecran {
  return {
    titre: 'Programme',
    sousTitre: () => 'Ouvre le chapitre que tu veux',

    async monter(racine: HTMLElement) {
      const [avancement, echues] = await Promise.all([
        etatDuProgramme(),
        fileDuJourPour('exercice', jourISO()),
      ]);

      const parLecon = new Map(avancement.map((a) => [a.lecon.id, a]));

      // Les niveaux dans l'ordre ou ils apparaissent dans le programme.
      const niveaux: Niveau[] = [];
      for (const chapitre of CHAPITRES) {
        const niveau = niveauDuChapitre(chapitre.id);
        if (niveau && !niveaux.includes(niveau)) niveaux.push(niveau);
      }

      remplacer(
        racine,
        el(
          'section',
          { class: 'ecran', 'aria-label': 'Programme' },
          carteRevision(echues.length),
          ...niveaux.map((niveau) => blocNiveau(niveau, parLecon)),
        ),
      );
    },
  };
}

/**
 * Ce qui revient aujourd'hui.
 *
 * Volontairement sobre et sans reproche : elle annonce un nombre, pas un
 * retard. Rien ne s'accumule en rouge, parce que culpabiliser quelqu'un qui
 * revient apres une semaine est le plus sur moyen qu'il ne revienne plus.
 */
function carteRevision(nombre: number): HTMLElement {
  if (nombre === 0) {
    return el(
      'div',
      { class: 'carte' },
      el('h2', { class: 'bloc__titre', text: 'Rien à réviser' }),
      el('p', {
        class: 'note',
        text:
          'Travaille un chapitre : ses exercices reviendront d’eux-mêmes, aux dates ' +
          'où la mémoire commence à lâcher.',
      }),
    );
  }

  return el(
    'div',
    { class: 'carte' },
    el(
      'div',
      { class: 'recap__ligne' },
      el('h2', { class: 'bloc__titre', text: 'Ce qui revient' }),
      el('span', { class: 'pastille pastille--en-cours', text: String(nombre) }),
    ),
    el('p', {
      class: 'note',
      text:
        nombre === 1
          ? 'Un exercice déjà vu attend d’être revu.'
          : `${nombre} exercices déjà vus attendent d’être revus.`,
    }),
    el('button', {
      type: 'button',
      class: 'bouton bouton--large',
      text: 'Réviser',
      onClick: () => naviguer('lecon', 'revision'),
    }),
  );
}

function blocNiveau(niveau: Niveau, parLecon: Map<string, AvancementLecon>): HTMLElement {
  const chapitres = CHAPITRES.filter((c) => niveauDuChapitre(c.id) === niveau);

  const lecons = chapitres.flatMap((c) => leconsDuChapitre(c.id));
  const achevees = lecons.filter((l) => parLecon.get(l.id)?.achevee).length;

  return el(
    'section',
    { class: 'niveau', 'aria-label': `Niveau ${niveau}` },
    el(
      'div',
      { class: 'niveau__entete' },
      el('span', { class: 'niveau__etiquette', text: niveau }),
      el('span', {
        class: 'note',
        text: `${achevees} / ${lecons.length} leçons`,
      }),
    ),
    PROMESSES[niveau] ? el('p', { class: 'note niveau__promesse', text: PROMESSES[niveau] }) : null,
    ...chapitres.map((chapitre) => carteChapitre(chapitre, parLecon)),
  );
}

function carteChapitre(
  chapitre: { id: (typeof CHAPITRES)[number]['id']; titre: string; resume: string },
  parLecon: Map<string, AvancementLecon>,
): HTMLElement {
  const lecons = leconsDuChapitre(chapitre.id);

  return el(
    'div',
    { class: 'carte chapitre' },
    el('h3', { class: 'chapitre__titre', text: chapitre.titre }),
    el('p', { class: 'note', text: chapitre.resume }),
    el(
      'ul',
      { class: 'chapitre__lecons' },
      ...lecons.map((lecon) => ligneLecon(lecon, parLecon.get(lecon.id))),
    ),
  );
}

function ligneLecon(lecon: Lecon, avancement: AvancementLecon | undefined): HTMLElement {
  const abordes = avancement?.abordes ?? 0;
  const total = avancement?.total ?? lecon.exercices.length;
  const achevee = avancement?.achevee ?? false;
  const commencee = abordes > 0 && !achevee;

  return el(
    'li',
    {},
    el(
      'button',
      {
        type: 'button',
        class: 'chapitre__lecon',
        // Le titre seul ne suffirait pas a une synthese vocale : on dit aussi
        // ou en est la lecon.
        'aria-label': `${lecon.titre} — ${abordes} exercices sur ${total}`,
        onClick: () => naviguer('lecon', 'jour', lecon.id),
      },
      el(
        'span',
        { class: 'chapitre__lecon-texte' },
        el('span', { class: 'chapitre__lecon-titre', text: lecon.titre }),
        el('span', { class: 'note', text: lecon.resume }),
      ),
      el('span', {
        class: `pastille ${achevee ? 'pastille--fait' : commencee ? 'pastille--en-cours' : ''}`,
        text: achevee ? 'Fait' : commencee ? `${abordes}/${total}` : 'À voir',
      }),
    ),
  );
}
