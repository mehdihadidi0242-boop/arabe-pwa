/**
 * Boutons d'ecoute : entendre la phrase, au debit normal ou ralenti.
 *
 * Le bouton lent n'est pas un gadget. Au debit normal, les voyelles breves
 * finales — celles qui portent les cas — sont pratiquement inaudibles pour
 * une oreille qui debute. C'est precisement ce que la lecon 5 demande de
 * distinguer.
 *
 * Les boutons sont **toujours affiches et toujours actifs**. Ils l'etaient
 * autrefois sous condition, selon qu'une voix arabe soit installee ou non, et
 * c'etait une erreur a deux titres : la fonction devenait introuvable sur les
 * appareils qui en avaient le plus besoin, et l'etat « muet » dependait d'une
 * liste de voix que le systeme livre quand il veut. Les phrases des lecons
 * sont desormais des fichiers livres avec l'application : il n'y a plus rien
 * a detecter.
 */

import { VITESSES } from '../domain/voix';
import { el, icone } from './dom';
import { arreterLecture, prononcer } from './lecture';

const HAUT_PARLEUR = [
  'M4 9.5h3.5l4.5-3.5v12l-4.5-3.5H4z',
  'M16 9a4 4 0 0 1 0 6',
];

const HAUT_PARLEUR_LENT = ['M4 9.5h3.5l4.5-3.5v12l-4.5-3.5H4z', 'M16 11h3'];

export interface OptionsEcoute {
  /** Texte arabe a prononcer. */
  texte: string;
  /** Propose aussi une ecoute ralentie. Vrai par defaut. */
  avecLent?: boolean;
  /** Affiche un message a l'utilisateur. */
  dire?: (message: string) => void;
}

export interface BoutonsEcoute {
  element: HTMLElement;
  /** Coupe la lecture en cours. A appeler avant de remplacer le bloc. */
  detacher: () => void;
}

export function boutonsEcouter(options: OptionsEcoute): BoutonsEcoute {
  const racine = el('div', { class: 'ecoute' });
  const avecLent = options.avecLent ?? true;

  const lire = (vitesse: number): void => {
    prononcer(options.texte, { vitesse, surErreur: options.dire });
  };

  racine.appendChild(
    el(
      'button',
      {
        type: 'button',
        class: 'ecoute__bouton',
        'aria-label': 'Écouter la phrase',
        onClick: () => lire(VITESSES.normale),
      },
      icone(HAUT_PARLEUR, 20),
      el('span', { text: 'Écouter' }),
    ),
  );

  if (avecLent) {
    racine.appendChild(
      el(
        'button',
        {
          type: 'button',
          class: 'ecoute__bouton ecoute__bouton--lent',
          'aria-label': 'Écouter lentement',
          onClick: () => lire(VITESSES.lente),
        },
        icone(HAUT_PARLEUR_LENT, 20),
        el('span', { text: 'Lentement' }),
      ),
    );
  }

  // Couper le son en quittant : sans cela, passer a la phrase suivante
  // laisserait la precedente se terminer par-dessus.
  return { element: racine, detacher: arreterLecture };
}

/**
 * Petit bouton d'ecoute, a poser a cote de n'importe quel texte arabe.
 *
 * On apprend souvent une prononciation en entendant d'abord, puis en lisant.
 * Ce bouton est donc present partout ou s'affiche de l'arabe, et notamment
 * dans les exercices : c'est la qu'on en a besoin, pas seulement dans la
 * lecon.
 */
export function petitBoutonEcouter(
  texte: string,
  dire?: (message: string) => void,
): HTMLElement {
  return el(
    'button',
    {
      type: 'button',
      class: 'ecoute__petit',
      'aria-label': 'Écouter',
      onClick: () => prononcer(texte, { surErreur: dire }),
    },
    icone(HAUT_PARLEUR, 16),
  );
}
