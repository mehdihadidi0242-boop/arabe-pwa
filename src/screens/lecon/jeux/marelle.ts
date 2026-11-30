/**
 * Marelle : les exercices a choix, joues au lieu d'etre coches.
 *
 * Les cases **sont** les propositions. On part de la terre, on saute sur
 * celle qu'on croit juste, et le ciel est au-dessus. C'est le meme exercice
 * qu'avant et la meme correction : seule la facon de le poser change.
 *
 * Deux decisions valent d'etre dites.
 *
 * Les propositions sont **melangees**, avec une graine tiree de
 * l'identifiant de l'exercice. Elles ne l'etaient pas dans l'affichage en
 * liste, et plusieurs exercices ont leur bonne reponse au meme rang : a la
 * longue, on retient la position au lieu de la langue. Le melange est stable,
 * donc le plateau ne saute pas d'un redessin a l'autre.
 *
 * Et la pierre marque **la case ou l'on est**, pas une case a eviter. Dans la
 * vraie marelle on saute par-dessus la case ou la pierre est tombee ; ici,
 * sauter une proposition n'enseignerait rien.
 */

import { melangerStable } from '../../../domain/exercices';
import { contientArabe } from '../../../domain/clips-audio';
import { dispositionMarelle, numeroDeCase, ordreDesCases, type Case } from '../../../domain/marelle';
import { petitBoutonEcouter } from '../../../ui/bouton-ecouter';
import { el } from '../../../ui/dom';

export interface OptionsMarelle {
  /** Propositions, dans l'ordre d'origine de l'exercice. */
  propositions: readonly string[];
  /** Identifiant de l'exercice, qui sert de graine au melange. */
  graine: string;
  /** Index de la proposition retenue, dans l'ordre d'origine. */
  choisie: number | null;
  /** Appele avec l'index d'origine de la proposition touchee. */
  surChoix: (index: number) => void;
  /** Affiche un message a l'utilisateur. */
  dire?: (message: string) => void;
}

export function plateauMarelle(options: OptionsMarelle): HTMLElement {
  const ordre = ordreDesCases(options.propositions, options.graine, melangerStable);

  const rangees = dispositionMarelle(ordre.length);

  const plateau = el(
    'div',
    {
      class: 'marelle',
      role: 'group',
      'aria-label': 'Marelle : saute sur la bonne case',
    },
    el('div', { class: 'marelle__ciel', text: 'CIEL', 'aria-hidden': 'true' }),
    // De la terre vers le ciel a l'ecran, donc la derniere rangee en premier
    // dans le document : on inverse pour que l'ordre de lecture et l'ordre
    // de tabulation suivent la montee.
    ...[...rangees].reverse().map((rangee) => rangeeDeCases(rangee, ordre, options)),
    el('div', { class: 'marelle__terre' }, el('span', { class: 'marelle__pierre' }), el('span', { text: 'Départ' })),
  );

  return plateau;
}

function rangeeDeCases(
  rangee: readonly number[],
  ordre: readonly Case[],
  options: OptionsMarelle,
): HTMLElement {
  return el(
    'div',
    { class: `marelle__rangee ${rangee.length === 2 ? 'marelle__rangee--paire' : ''}` },
    ...rangee.map((position) => {
      const entree = ordre[position];
      if (!entree) return el('span');
      return caseDeMarelle(entree, position, options);
    }),
  );
}

function caseDeMarelle(
  entree: Case,
  position: number,
  options: OptionsMarelle,
): HTMLElement {
  const ici = options.choisie === entree.index;
  const arabe = contientArabe(entree.texte);

  const bouton = el(
    'button',
    {
      type: 'button',
      class: `marelle__case ${ici ? 'marelle__case--ici' : ''} ${arabe ? 'ar' : ''}`,
      dir: arabe ? 'rtl' : 'ltr',
      lang: arabe ? 'ar' : 'fr',
      'aria-pressed': ici ? 'true' : 'false',
      onClick: () => options.surChoix(entree.index),
    },
    el('span', { class: 'marelle__numero', text: String(numeroDeCase(position)), 'aria-hidden': 'true' }),
    el('span', { class: 'marelle__texte', text: entree.texte }),
    // La pierre se pose sur la case ou l'on est : c'est le seul retour
    // immediat du jeu, avant la correction.
    ici ? el('span', { class: 'marelle__pierre marelle__pierre--posee', 'aria-hidden': 'true' }) : null,
  );

  // Choisir entre deux formes arabes proches se fait autant a l'oreille qu'a
  // l'oeil : le bouton d'ecoute reste, hors de la case pour ne pas declencher
  // le saut en voulant ecouter.
  if (!arabe) return bouton;
  return el('div', { class: 'marelle__case-ligne' }, bouton, petitBoutonEcouter(entree.texte, options.dire));
}
