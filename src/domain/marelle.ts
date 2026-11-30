/**
 * Plateau de marelle : disposition des cases, en logique pure.
 *
 * La marelle remplace l'affichage en liste des exercices a choix. Les cases
 * **sont** les propositions : on saute sur la bonne. Le dessin monte de la
 * terre vers le ciel, parce que c'est ce que fait une marelle et parce que
 * ca donne une direction a l'exercice.
 *
 * La disposition est isolee ici pour une raison simple : c'est la seule part
 * du jeu qui se verifie sans navigateur, et c'est celle ou une erreur se
 * verrait le moins — une case oubliee, et une proposition devient
 * injoignable.
 */

/** Une rangee du plateau : une case seule, ou deux cote a cote. */
export type Rangee = readonly number[];

/**
 * Suite des tailles de rangees de la marelle francaise classique :
 * 1, 2, 3, puis 4-5 cote a cote, 6, puis 7-8 cote a cote.
 *
 * On la repete si les propositions sont plus nombreuses. Elle n'a rien de
 * necessaire mathematiquement : c'est la silhouette qu'on reconnait, et c'est
 * tout l'interet de reprendre un jeu d'enfance.
 */
const MOTIF: readonly number[] = [1, 1, 1, 2, 1, 2];

/**
 * Repartit `nombre` propositions en rangees, de la terre vers le ciel.
 *
 * L'index rendu est celui de la proposition dans la liste d'origine : c'est
 * lui qu'on renvoie a la correction, et il ne doit jamais etre confondu avec
 * la position a l'ecran.
 */
export function dispositionMarelle(nombre: number): Rangee[] {
  if (nombre <= 0) return [];

  const rangees: number[][] = [];
  let pose = 0;
  let pas = 0;

  while (pose < nombre) {
    const voulu = MOTIF[pas % MOTIF.length] ?? 1;
    // Une paire incomplete en fin de plateau devient une case seule : mieux
    // vaut une marelle un peu plus courte qu'une case vide sur laquelle on
    // pourrait croire qu'il faut sauter.
    const taille = Math.min(voulu, nombre - pose);
    rangees.push(Array.from({ length: taille }, (_, i) => pose + i));
    pose += taille;
    pas += 1;
  }

  return rangees;
}

/** Numero affiche sur une case, comme a la craie sur le trottoir. */
export function numeroDeCase(index: number): number {
  return index + 1;
}

/** Une case : ce qu'elle montre, et la proposition qu'elle designe. */
export interface Case {
  texte: string;
  /** Index dans la liste d'origine de l'exercice, jamais la position a l'ecran. */
  index: number;
}

/**
 * Ordre des cases sur le plateau, propositions melangees.
 *
 * Le melange existe parce que l'affichage en liste n'en avait pas : plusieurs
 * exercices ont leur bonne reponse au meme rang, et a la longue on retient la
 * position au lieu de la langue. Il est stable, tire de l'identifiant de
 * l'exercice, pour que le plateau ne saute pas d'un redessin a l'autre.
 *
 * La fonction est ici, et non dans l'affichage, pour une raison precise :
 * elle porte l'invariant dont depend toute la correction — chaque case garde
 * l'index d'origine de son texte. Une erreur la dessus marquerait fausses des
 * reponses justes, et le jeu aurait l'air casse sans qu'on sache pourquoi.
 */
export function ordreDesCases(
  propositions: readonly string[],
  graine: string,
  melanger: <T>(elements: readonly T[], graine: string) => T[],
): Case[] {
  return melanger(
    propositions.map((texte, index) => ({ texte, index })),
    graine,
  );
}

/**
 * Verifie qu'une disposition couvre bien toutes les propositions, une fois
 * chacune. Sert aux tests, et de garde-fou si le motif change un jour.
 */
export function dispositionComplete(rangees: readonly Rangee[], nombre: number): boolean {
  const vus = rangees.flat();
  if (vus.length !== nombre) return false;
  return new Set(vus).size === nombre && vus.every((i) => i >= 0 && i < nombre);
}
