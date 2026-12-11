/**
 * Ecran « Suivi ».
 *
 * Il montre le temps passe et l'avancement, sans jamais les transformer en
 * reproche : les journees a venir ne comptent pas dans ce qui etait prevu, et
 * une serie ne se casse pas parce que la journee vient de commencer.
 *
 * C'est aussi ici qu'atterrit le rappel d'export, comme le prevoyait le
 * handoff.
 */

import type { Ecran } from '../app/ecran';
import { naviguer } from '../app/routeur';
import { toutesLesCartes } from '../data/cartes';
import { tousLesExercices, LECONS } from '../data/lecons/index';
import { toutLeProgres } from '../data/progres';
import { dernierExport, exportEnRetard } from '../data/sauvegarde';
import { dateLongue, depuisISO, jourISO } from '../domain/dates';
import {
  aReviser,
  JOURS_ACQUIS,
  progression,
  serieDeRevisions,
  type Progression,
} from '../domain/statistiques';
import { el, remplacer } from '../ui/dom';
import { messageVide } from './darija/commun';

export function ecranSuivi(): Ecran {
  return {
    titre: 'Suivi',
    sousTitre: () => 'Ce que tu as acquis',

    async monter(racine: HTMLElement) {
      const aujourdhui = jourISO();
      const [cartes, progres] = await Promise.all([toutesLesCartes(), toutLeProgres()]);

      const avancement = progression(cartes, tousLesExercices().length);
      const echues = aReviser(
        cartes.filter((c) => c.kind === 'exercice'),
        aujourdhui,
      );
      const serie = serieDeRevisions(cartes, aujourdhui);
      const leconsTerminees = progres.filter((p) => p.terminee).length;

      const rappel = el('div');

      const riennEncore = cartes.length === 0;

      remplacer(
        racine,
        el(
          'section',
          { class: 'ecran', 'aria-label': 'Suivi' },
          rappel,
          riennEncore
            ? messageVide(
                'Rien à suivre pour l’instant.',
                'Ouvre un chapitre : les chiffres apparaîtront ici.',
              )
            : null,
          riennEncore ? null : chiffresCles(serie, avancement.acquis, echues),
          riennEncore ? null : carteProgression(avancement, leconsTerminees),
        ),
      );

      await dessinerRappel(rappel, riennEncore);
    },
  };
}

// ------------------------------------------------------------------

/**
 * Rappel de sauvegarde.
 * Inutile tant qu'il n'y a rien a perdre : reclamer un export a quelqu'un qui
 * n'a pas encore commence serait du bruit.
 */
async function dessinerRappel(hote: HTMLElement, riennEncore: boolean): Promise<void> {
  if (riennEncore || !(await exportEnRetard())) {
    remplacer(hote);
    return;
  }

  const dernier = await dernierExport();
  remplacer(
    hote,
    el(
      'div',
      { class: 'note--demo', role: 'status' },
      el('p', {
        text:
          dernier === null
            ? 'Tu n’as encore jamais sauvegardé. Rien ne quitte ce navigateur : sans export, un incident effacerait tout.'
            : `Dernière sauvegarde le ${dateLongue(depuisISO(dernier)).toLowerCase()}. Il est temps d’en refaire une.`,
      }),
      el('button', {
        type: 'button',
        class: 'bouton bouton--secondaire bouton--compact',
        text: 'Aller à la sauvegarde',
        onClick: () => naviguer('apropos'),
      }),
    ),
  );
}

/**
 * Les trois chiffres de tete.
 *
 * Ils ne parlent plus de minutes. Le temps passe se mesurait sur la seance
 * du jour, qui a disparu avec le planning impose : plus rien ne l'enregistre,
 * et afficher « 0 min sur 2 h 30 prevues » serait rendre compte d'un objectif
 * qui n'existe plus. Ce qui reste se mesure sur ce qu'on sait plutot que sur
 * le temps qu'on y a mis, ce qui est de toute facon la meilleure mesure.
 */
function chiffresCles(serie: number, acquis: number, echues: number): HTMLElement {
  return el(
    'div',
    { class: 'chiffres' },
    chiffre(
      'Série',
      serie > 0 ? String(serie) : '—',
      serie > 1 ? 'jours de suite' : serie === 1 ? 'jour' : 'à démarrer',
    ),
    chiffre('Acquis', String(acquis), acquis > 1 ? 'exercices' : 'exercice'),
    chiffre('À réviser', String(echues), echues > 1 ? 'exercices échus' : 'exercice échu'),
  );
}

function chiffre(etiquette: string, valeur: string, detail: string): HTMLElement {
  return el(
    'div',
    { class: 'chiffre' },
    el('div', { class: 'chiffre__etiquette', text: etiquette }),
    el('div', { class: 'chiffre__valeur', text: valeur }),
    el('div', { class: 'chiffre__detail', text: detail }),
  );
}

function carteProgression(avancement: Progression, leconsTerminees: number): HTMLElement {
  const circonference = 276.5; // 2 π r, avec r = 44
  const remplissage = ((avancement.pourcentage / 100) * circonference).toFixed(1);

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '104');
  svg.setAttribute('height', '104');
  svg.setAttribute('viewBox', '0 0 104 104');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${avancement.pourcentage} pour cent du programme acquis`);

  const cercle = (attributs: Record<string, string>) => {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    for (const [nom, valeur] of Object.entries(attributs)) c.setAttribute(nom, valeur);
    return c;
  };

  svg.appendChild(
    cercle({ cx: '52', cy: '52', r: '44', fill: 'none', stroke: 'var(--surface-2)', 'stroke-width': '10' }),
  );
  svg.appendChild(
    cercle({
      cx: '52',
      cy: '52',
      r: '44',
      fill: 'none',
      stroke: 'var(--accent)',
      'stroke-width': '10',
      'stroke-linecap': 'round',
      'stroke-dasharray': `${remplissage} ${circonference}`,
      transform: 'rotate(-90 52 52)',
    }),
  );

  const texte = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  texte.setAttribute('x', '52');
  texte.setAttribute('y', '58');
  texte.setAttribute('text-anchor', 'middle');
  texte.setAttribute('font-size', '20');
  texte.setAttribute('font-weight', '700');
  texte.setAttribute('fill', 'var(--ink)');
  texte.textContent = `${avancement.pourcentage} %`;
  svg.appendChild(texte);

  return el(
    'div',
    { class: 'carte progression' },
    svg,
    el(
      'div',
      { class: 'progression__texte' },
      el('h2', { class: 'bloc__titre', text: 'Programme acquis' }),
      el('p', {
        class: 'note',
        text:
          `${avancement.acquis} exercices sur ${avancement.total} ne résistent plus : ` +
          `la révision les a repoussés à plus de ${JOURS_ACQUIS} jours.`,
      }),
      el('p', {
        class: 'note',
        text:
          `${avancement.vus} exercices rencontrés · ` +
          `${leconsTerminees} leçon${leconsTerminees > 1 ? 's' : ''} sur ${LECONS.length} terminée${
            leconsTerminees > 1 ? 's' : ''
          }`,
      }),
    ),
  );
}
