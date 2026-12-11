/**
 * Routage par fragment d'URL : « #/coran/verset ».
 *
 * Le fragment permet au bouton « retour » du telephone de fonctionner et
 * survit a un rechargement, sans avoir besoin d'un serveur qui reecrit les
 * chemins — condition necessaire pour une application ouverte depuis le cache
 * du service worker.
 */

export type Onglet = 'programme' | 'lecon' | 'darija' | 'suivi' | 'apropos';

export interface Route {
  onglet: Onglet;
  vue: string | null;
  /**
   * Troisieme segment, quand la vue vise un objet precis — l'identifiant
   * d'une lecon, par exemple.
   *
   * Il est dans l'URL et non dans une variable de module pour que le bouton
   * « retour » du telephone revienne a la lecon precedente et non a une page
   * qui aurait change sous les doigts.
   */
  parametre: string | null;
}

const ONGLETS: readonly Onglet[] = ['programme', 'lecon', 'darija', 'suivi', 'apropos'];

const CLE_DERNIER_ONGLET = 'arabe.onglet';

export const ROUTE_PAR_DEFAUT: Route = { onglet: 'programme', vue: null, parametre: null };

/**
 * Analyse un fragment d'URL. Tout fragment inconnu retombe sur le programme.
 *
 * Un fragment « #/aujourdhui » enregistre avant la disparition de cet onglet
 * retombe donc lui aussi sur le programme, sans erreur.
 */
export function analyser(fragment: string): Route {
  const nettoye = fragment.replace(/^#\/?/, '');
  if (nettoye === '') return ROUTE_PAR_DEFAUT;

  const [onglet, vue, parametre] = nettoye.split('/');
  if (!onglet || !ONGLETS.includes(onglet as Onglet)) return ROUTE_PAR_DEFAUT;
  return {
    onglet: onglet as Onglet,
    vue: vue ?? null,
    parametre: parametre ? decodeURIComponent(parametre) : null,
  };
}

/** Fragment correspondant a une route. */
export function versFragment(route: Route): string {
  if (!route.vue) return `#/${route.onglet}`;
  const base = `#/${route.onglet}/${route.vue}`;
  // Un identifiant de lecon n'a rien d'exotique, mais rien ne garantit qu'un
  // futur parametre n'aura pas d'espace ou d'accent.
  return route.parametre ? `${base}/${encodeURIComponent(route.parametre)}` : base;
}

/** Route courante d'apres l'URL. */
export function routeCourante(): Route {
  return analyser(location.hash);
}

/** Navigue (ajoute une entree a l'historique). */
export function naviguer(
  onglet: Onglet,
  vue: string | null = null,
  parametre: string | null = null,
): void {
  const fragment = versFragment({ onglet, vue, parametre });
  if (location.hash === fragment) return;
  location.hash = fragment;
}

/** S'abonne aux changements de route. Renvoie la fonction de desabonnement. */
export function surChangement(rappel: (route: Route) => void): () => void {
  const gestionnaire = () => rappel(routeCourante());
  window.addEventListener('hashchange', gestionnaire);
  return () => window.removeEventListener('hashchange', gestionnaire);
}

/** Memorise le dernier onglet visite (avec le theme, seul usage de localStorage). */
export function memoriserOnglet(onglet: Onglet): void {
  try {
    localStorage.setItem(CLE_DERNIER_ONGLET, onglet);
  } catch {
    /* stockage indisponible */
  }
}

/** Dernier onglet visite, ou le programme. */
export function dernierOnglet(): Onglet {
  try {
    const valeur = localStorage.getItem(CLE_DERNIER_ONGLET);
    if (valeur && ONGLETS.includes(valeur as Onglet)) return valeur as Onglet;
  } catch {
    /* stockage indisponible */
  }
  return 'programme';
}
