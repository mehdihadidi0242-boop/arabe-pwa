/**
 * Marelle : les exercices a choix, joues au lieu d'etre coches.
 *
 * Les cases **sont** les propositions. On part de la terre, on saute sur
 * celle qu'on croit juste, et le ciel est au-dessus. C'est le meme exercice
 * qu'avant et la meme correction : seule la facon de le poser change.
 *
 * Trois decisions valent d'etre dites.
 *
 * Les propositions sont **melangees**, avec une graine tiree de
 * l'identifiant de l'exercice. Elles ne l'etaient pas dans l'affichage en
 * liste, et plusieurs exercices ont leur bonne reponse au meme rang : a la
 * longue, on retient la position au lieu de la langue. Le melange est stable,
 * donc le plateau ne saute pas d'un redessin a l'autre.
 *
 * La pierre marque **la case ou l'on est**, pas une case a eviter. Dans la
 * vraie marelle on saute par-dessus la case ou la pierre est tombee ; ici,
 * sauter une proposition n'enseignerait rien.
 *
 * Et la validation se **joue** : la pierre tombe, puis أنا monte de case en
 * case. Juste, il franchit la derniere et gagne le ciel ; faux, il s'ecrase
 * et devient خطأ. L'animation n'est pas qu'un ornement — elle dit ou l'on en
 * est et ce qui vient d'arriver, la ou un simple changement de couleur se
 * rate quand on regarde ailleurs.
 */

import { melangerStable } from '../../../domain/exercices';
import { contientArabe } from '../../../domain/clips-audio';
import {
  dispositionMarelle,
  numeroDeCase,
  ordreDesCases,
  type Case,
} from '../../../domain/marelle';
import { petitBoutonEcouter } from '../../../ui/bouton-ecouter';
import { el } from '../../../ui/dom';

/** Le pion : « moi ». C'est la personne qui joue qui monte la marelle. */
const PION = 'أنا';

/** Ce que devient le pion quand il s'ecrase. */
const RATE = 'خطأ';

/** Duree d'un saut d'une case a la suivante, en millisecondes. */
const SAUT_MS = 230;

/** Duree de la chute de la pierre. */
const CHUTE_MS = 320;

/**
 * Temps pendant lequel l'issue reste a l'ecran avant que la correction ne
 * remplace le plateau.
 *
 * Sans cette pause, l'arrivee au ciel et l'ecrasement en خطأ disparaissaient
 * aussitot joues : le redessin suit immediatement, et on ne voyait que la
 * correction ecrite. Or c'est ce moment-la qui dit ce qui vient de se
 * passer.
 */
const POSE_MS = 700;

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

export interface Plateau {
  element: HTMLElement;
  /**
   * Joue la montee jusqu'a la case choisie. Rend la main quand c'est fini,
   * pour que la correction s'affiche apres et non pendant.
   */
  jouer: (correct: boolean) => Promise<void>;
}

export function plateauMarelle(options: OptionsMarelle): Plateau {
  const ordre = ordreDesCases(options.propositions, options.graine, melangerStable);
  const rangees = dispositionMarelle(ordre.length);

  /** Les cases, de la terre vers le ciel, dans l'ordre du parcours. */
  const cases = new Map<number, HTMLElement>();

  const ciel = el('div', { class: 'marelle__ciel' }, el('span', { text: 'CIEL' }));
  const terre = el('div', { class: 'marelle__terre' }, el('span', { text: 'Départ' }));

  const pion = el('span', { class: 'marelle__pion', 'aria-hidden': 'true', text: PION });
  const pierre = el('span', { class: 'marelle__pierre', 'aria-hidden': 'true' });

  const element = el(
    'div',
    { class: 'marelle', role: 'group', 'aria-label': 'Marelle : saute sur la bonne case' },
    ciel,
    // L'ecran montre la terre en bas et le ciel en haut ; le document suit
    // donc l'ordre inverse des rangees, pour que la lecture et le parcours
    // au clavier montent eux aussi.
    ...[...rangees]
      .reverse()
      .map((rangee) => rangeeDeCases(rangee, ordre, options, cases)),
    terre,
    pion,
    pierre,
  );

  return {
    element,
    jouer: (correct) => jouerLaMontee({ element, cases, rangees, ordre, options, ciel, terre, pion, pierre, correct }),
  };
}

function rangeeDeCases(
  rangee: readonly number[],
  ordre: readonly Case[],
  options: OptionsMarelle,
  cases: Map<number, HTMLElement>,
): HTMLElement {
  return el(
    'div',
    { class: `marelle__rangee ${rangee.length === 2 ? 'marelle__rangee--paire' : ''}` },
    ...rangee.map((position) => {
      const entree = ordre[position];
      if (!entree) return el('span');
      return caseDeMarelle(entree, position, options, cases);
    }),
  );
}

function caseDeMarelle(
  entree: Case,
  position: number,
  options: OptionsMarelle,
  cases: Map<number, HTMLElement>,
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
    el('span', {
      class: 'marelle__numero',
      text: String(numeroDeCase(position)),
      'aria-hidden': 'true',
    }),
    el('span', { class: 'marelle__texte', text: entree.texte }),
  );

  cases.set(position, bouton);

  // Le bouton d'ecoute reste hors de la case : dedans, on sauterait sur la
  // case en voulant seulement entendre la proposition.
  if (!arabe) return bouton;
  return el(
    'div',
    { class: 'marelle__case-ligne' },
    bouton,
    petitBoutonEcouter(entree.texte, options.dire),
  );
}

interface Montee {
  element: HTMLElement;
  cases: Map<number, HTMLElement>;
  rangees: readonly (readonly number[])[];
  ordre: readonly Case[];
  options: OptionsMarelle;
  ciel: HTMLElement;
  terre: HTMLElement;
  pion: HTMLElement;
  pierre: HTMLElement;
  correct: boolean;
}

/** Centre d'un element, dans le repere du plateau. */
function centre(plateau: HTMLElement, cible: HTMLElement): { x: number; y: number } {
  const p = plateau.getBoundingClientRect();
  const c = cible.getBoundingClientRect();
  return { x: c.left - p.left + c.width / 2, y: c.top - p.top + c.height / 2 };
}

/** Vrai si la personne a demande qu'on limite les animations. */
function animationsReduites(): boolean {
  return (
    typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

async function jouerLaMontee(m: Montee): Promise<void> {
  const choisie = m.options.choisie;
  if (choisie === null) return;

  // Rang de la case choisie dans le parcours, et rangee ou elle se trouve.
  const position = m.ordre.findIndex((c) => c.index === choisie);
  if (position < 0) return;
  const rangArrivee = m.rangees.findIndex((r) => r.includes(position));
  if (rangArrivee < 0) return;

  const caseChoisie = m.cases.get(position);
  if (!caseChoisie) return;

  // On fige le plateau : un appui pendant la montee changerait la reponse
  // deja corrigee.
  m.element.classList.add('marelle--en-jeu');

  const arrivee = centre(m.element, caseChoisie);
  m.pierre.classList.add('marelle__pierre--en-jeu');
  placer(m.pierre, arrivee);

  if (animationsReduites()) {
    // On montre l'issue sans la jouer : la personne a demande le calme.
    terminer(m, caseChoisie);
    return;
  }

  // 1. La pierre tombe sur la case choisie.
  await jouerAnimation(m.pierre, [
    { transform: translation(arrivee, -70), opacity: '0' },
    { transform: translation(arrivee, 0), opacity: '1' },
  ], CHUTE_MS, 'cubic-bezier(.4,0,.7,1)');

  // 2. أنا monte, une rangee apres l'autre, jusqu'a celle d'avant l'arrivee.
  m.pion.classList.add('marelle__pion--en-jeu');
  let depuis = centre(m.element, m.terre);
  placer(m.pion, depuis);
  m.pion.style.opacity = '1';

  for (let rang = 0; rang < rangArrivee; rang += 1) {
    const rangee = m.rangees[rang];
    const etape = rangee?.[0];
    if (etape === undefined) continue;
    const cible = m.cases.get(etape);
    if (!cible) continue;
    const vers = centre(m.element, cible);
    await sauter(m.pion, depuis, vers);
    depuis = vers;
  }

  if (m.correct) {
    // 3a. Il franchit la case choisie sans s'y poser, et gagne le ciel.
    const cieux = centre(m.element, m.ciel);
    await sauter(m.pion, depuis, cieux, 1.7, SAUT_MS * 2);
    m.pion.classList.add('marelle__pion--arrive');
  } else {
    // 3b. Il se pose sur la case, s'ecrase, et devient « faux ».
    await sauter(m.pion, depuis, arrivee);
    m.pion.textContent = RATE;
    m.pion.classList.add('marelle__pion--ecrase');
    await jouerAnimation(m.pion, [
      { transform: `${translation(arrivee, 0)} scale(1)` },
      { transform: `${translation(arrivee, 6)} scale(1.25, 0.65)`, offset: 0.45 },
      { transform: `${translation(arrivee, 0)} scale(1)` },
    ], 320, 'ease-out');
  }

  marquer(m, caseChoisie);
  await pause(POSE_MS);
}

/** Attend, sans rien faire. */
function pause(ms: number): Promise<void> {
  return new Promise((fini) => setTimeout(fini, ms));
}

/** Pose l'issue sans la jouer, pour les animations reduites. */
function terminer(m: Montee, caseChoisie: HTMLElement): void {
  m.pion.classList.add('marelle__pion--en-jeu');
  if (m.correct) {
    placer(m.pion, centre(m.element, m.ciel));
    m.pion.classList.add('marelle__pion--arrive');
  } else {
    placer(m.pion, centre(m.element, caseChoisie));
    m.pion.textContent = RATE;
    m.pion.classList.add('marelle__pion--ecrase');
  }
  m.pion.style.opacity = '1';
  marquer(m, caseChoisie);
}

function marquer(m: Montee, caseChoisie: HTMLElement): void {
  caseChoisie.classList.add(m.correct ? 'marelle__case--juste' : 'marelle__case--ratee');
}

function placer(element: HTMLElement, p: { x: number; y: number }): void {
  element.style.transform = translation(p, 0);
}

function translation(p: { x: number; y: number }, decalageY: number): string {
  // Le pion est centre sur le point vise : d'ou le recentrage de moitie.
  return `translate(${p.x}px, ${p.y + decalageY}px) translate(-50%, -50%)`;
}

/** Un saut en arc, d'un point a un autre. */
function sauter(
  pion: HTMLElement,
  de: { x: number; y: number },
  vers: { x: number; y: number },
  hauteur = 1,
  duree = SAUT_MS,
): Promise<void> {
  const sommet = Math.min(de.y, vers.y) - 34 * hauteur;
  return jouerAnimation(
    pion,
    [
      { transform: translation(de, 0) },
      { transform: translation({ x: (de.x + vers.x) / 2, y: sommet }, 0), offset: 0.5 },
      { transform: translation(vers, 0) },
    ],
    duree,
    'ease-in-out',
  ).then(() => placer(pion, vers));
}

/**
 * Joue une animation et attend sa fin.
 *
 * Le repli est important : `animate` manque sur de vieux moteurs, et une
 * promesse qui ne se resout jamais bloquerait la correction. Mieux vaut un
 * exercice sans animation qu'un exercice fige.
 */
async function jouerAnimation(
  element: HTMLElement,
  etapes: Keyframe[],
  duree: number,
  easing: string,
): Promise<void> {
  if (typeof element.animate !== 'function') return;
  try {
    await element.animate(etapes, { duration: duree, easing, fill: 'forwards' }).finished;
  } catch {
    // Animation interrompue — par un changement d'ecran, le plus souvent.
  }
}
