/**
 * Lecon « Les voyelles » — le moment ou la lecture devient possible.
 *
 * C'est la lecon charniere du debut. Tant qu'on ne sait pas lire les
 * harakat, un mot arabe est un squelette qu'on devine ; une fois qu'on les
 * lit, on prononce sans deviner.
 *
 * Elle est placee apres l'alphabet et avant les pronoms, parce qu'on ne peut
 * pas prononcer أَنْتَ sans savoir ce que valent la fatha et le sukun.
 *
 * C'est aussi ici que se dit le tanwin, qui portera toute la lecon sur la
 * phrase nominale : mieux vaut l'avoir vu comme un signe de voyelle avant de
 * le rencontrer comme une marque de cas.
 */

import type { Lecon } from './types';

export const voyelles: Lecon = {
  id: 'voyelles',
  ordre: 3,
  niveau: 'A1',
  chapitre: 'ecriture',
  titre: 'Les voyelles',
  titreAr: 'الحَرَكَات',
  resume:
    'Lire les signes qui donnent le son : a, i, u, l’absence de voyelle, le ' +
    'doublement, et les voyelles longues.',

  sections: [
    {
      type: 'texte',
      contenu:
        'Le français écrit ses voyelles sur la ligne : « b », « a », « bal ». L’arabe ' +
        'ne le fait pas. Il écrit les consonnes, et pose les voyelles **au-dessus ou ' +
        'au-dessous**, sous forme de petits signes appelés harakāt.',
    },
    {
      type: 'texte',
      contenu:
        'Trois signes suffisent pour les voyelles courtes. Toujours les mêmes, toujours ' +
        'au même endroit.',
    },
    {
      type: 'tableau',
      entetes: ['Signe', 'Nom', 'Son', 'Exemple'],
      lignes: [
        ['ـَ', 'fatḥa', 'a', 'بَ = ba'],
        ['ـِ', 'kasra', 'i', 'بِ = bi'],
        ['ـُ', 'ḍamma', 'ou', 'بُ = bou'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'La fatḥa et la ḍamma se posent **au-dessus** de la lettre, la kasra ' +
        '**au-dessous**. Le signe appartient à la lettre qu’il touche, et se lit ' +
        '**après** elle : بَ se dit « ba », jamais « ab ».',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'بَ', translit: 'ba', fr: 'la lettre b avec le son a' },
        { ar: 'بِ', translit: 'bi', fr: 'la lettre b avec le son i' },
        { ar: 'بُ', translit: 'bu', fr: 'la lettre b avec le son ou' },
      ],
    },
    { type: 'titre', contenu: 'Quand il n’y a pas de voyelle' },
    {
      type: 'texte',
      contenu:
        'Un petit rond au-dessus d’une lettre, ـْ, dit qu’elle **n’a pas** de voyelle : ' +
        'on l’appelle sukūn. La lettre se colle alors à la précédente.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'بَرْد', translit: 'bard', fr: 'le froid', note: 'ر porte un sukūn : « bar-d », et non « bara-d ».' },
        { ar: 'دَرْس', translit: 'dars', fr: 'une leçon' },
      ],
    },
    { type: 'titre', contenu: 'Quand la lettre compte double' },
    {
      type: 'texte',
      contenu:
        'Un petit « w » au-dessus, ـّ, s’appelle shadda : la lettre est **doublée**. ' +
        'Le français fait la même chose à l’oreille dans « il l’a lu » — on tient la ' +
        'consonne plus longtemps.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'مُدَرِّس', translit: 'mudarris', fr: 'un enseignant', note: 'Le ر est doublé : « mudar-ris ».' },
        { ar: 'سَيَّارَة', translit: 'sayyāra', fr: 'une voiture' },
      ],
    },
    {
      type: 'piege',
      contenu:
        'La shadda n’est pas un ornement : مُدَرِّس (enseignant) et مُدَرِّس sans ' +
        'doublement ne seraient pas le même mot. Tenir la consonne fait partie de la ' +
        'prononciation, comme le double « n » de « année » en français soigné.',
    },
    { type: 'titre', contenu: 'Les voyelles longues' },
    {
      type: 'texte',
      contenu:
        'Pour allonger une voyelle, l’arabe ajoute une lettre entière après elle : ' +
        'ا pour le a, ي pour le i, و pour le ou. La voyelle courte reste écrite avant.',
    },
    {
      type: 'tableau',
      entetes: ['Court', 'Long', 'Ce qu’on entend'],
      lignes: [
        ['بَ (ba)', 'بَا (bā)', 'a tenu deux fois plus longtemps'],
        ['بِ (bi)', 'بِي (bī)', 'i tenu'],
        ['بُ (bu)', 'بُو (bū)', 'ou tenu'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'La longueur **change le mot**, comme en italien ou en japonais. Ce n’est pas ' +
        'une nuance : كَتَب (il a écrit) et كَاتِب (un écrivain) ne diffèrent d’abord ' +
        'que par là.',
    },
    { type: 'titre', contenu: 'Le double signe de la fin' },
    {
      type: 'texte',
      contenu:
        'Quand un signe de voyelle est **doublé** en fin de mot, il ajoute un son « n » : ' +
        'c’est le tanwīn. Tu le reverras longuement plus tard — pour l’instant, retiens ' +
        'seulement qu’il se prononce.',
    },
    {
      type: 'tableau',
      entetes: ['Signe', 'Se lit', 'Exemple'],
      lignes: [
        ['ـٌ', 'oun', 'بَيْتٌ = baytoun'],
        ['ـٍ', 'in', 'بَيْتٍ = baytin'],
        ['ـً', 'an', 'بَيْتًا = baytan'],
      ],
    },
    {
      type: 'texte',
      contenu:
        'Dernière chose rassurante : dans un texte ordinaire — un journal, un panneau, ' +
        'un message — **les harakāt ne sont pas écrites**. On les devine d’après le mot. ' +
        'Elles le sont dans les livres d’apprentissage, le Coran, et dans cette ' +
        'application, précisément pour que tu n’aies rien à deviner.',
    },
  ],

  exercices: [
    {
      id: 'voy-1',
      lecon: 'voyelles',
      type: 'qcm',
      consigne: 'Comment se lit بِ ?',
      enonce: 'بِ',
      options: ['ba', 'bi', 'bou'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'Le signe est **sous** la lettre : c’est une kasra, donc le son i.',
    },
    {
      id: 'voy-2',
      lecon: 'voyelles',
      type: 'qcm',
      consigne: 'Que signifie le petit rond ـْ au-dessus d’une lettre ?',
      enonce: 'بَرْد',
      options: [
        'La lettre est doublée',
        'La lettre n’a pas de voyelle',
        'La voyelle est longue',
      ],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'C’est un sukūn : aucune voyelle. بَرْد se lit « bard » et non « barad ».',
    },
    {
      id: 'voy-3',
      lecon: 'voyelles',
      type: 'qcm',
      consigne: 'Laquelle de ces écritures donne un « ou » long ?',
      enonce: 'Repère la voyelle courte et la lettre qui l’allonge.',
      options: ['بُ', 'بُو', 'بُي'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'Une ḍamma suivie de و allonge le son : بُو se lit « bū ».',
    },
    {
      id: 'voy-4',
      lecon: 'voyelles',
      type: 'qcm',
      consigne: 'Que fait la shadda ـّ ?',
      enonce: 'مُدَرِّس',
      options: [
        'Elle double la lettre',
        'Elle supprime la voyelle',
        'Elle allonge la voyelle',
      ],
      bonne: 0,
      tolerance: 'souple',
      explication:
        'Elle double la consonne : on la tient plus longtemps. « mudar-ris ».',
    },
    {
      id: 'voy-5',
      lecon: 'voyelles',
      type: 'saisie',
      consigne: 'Écris la lettre ب avec une fatḥa.',
      enonce: 'Le son « ba ».',
      reponses: ['بَ'],
      tolerance: 'stricte',
      indice: 'La fatḥa se pose au-dessus.',
      explication: 'بَ : la lettre ب surmontée d’une fatḥa, qui se lit « ba ».',
    },
    {
      id: 'voy-6',
      lecon: 'voyelles',
      type: 'saisie',
      consigne: 'Écris la lettre ك avec une kasra.',
      enonce: 'Le son « ki ».',
      reponses: ['كِ'],
      tolerance: 'stricte',
      indice: 'La kasra se pose au-dessous.',
      explication: 'كِ : la kasra se place sous la lettre, et se lit après elle.',
    },
    {
      id: 'voy-7',
      lecon: 'voyelles',
      type: 'trou',
      consigne: 'Complète pour obtenir « dars » (une leçon).',
      enonce: 'دَ___س',
      reponses: ['رْ'],
      tolerance: 'stricte',
      indice: 'Le ر ne porte pas de voyelle.',
      explication:
        'دَرْس : le ر porte un sukūn, donc aucun son de voyelle entre lui et le س.',
    },
    {
      id: 'voy-8',
      lecon: 'voyelles',
      type: 'ordre',
      consigne: 'Remets les trois voyelles courtes dans l’ordre du tableau.',
      enonce: 'fatḥa, kasra, ḍamma',
      segments: ['ـَ', 'ـِ', 'ـُ'],
      tolerance: 'stricte',
      explication: 'L’ordre appris est fatḥa (a), kasra (i), ḍamma (ou).',
    },
    {
      id: 'voy-9',
      lecon: 'voyelles',
      type: 'qcm',
      consigne: 'Dans un journal arabe ordinaire, les voyelles sont-elles écrites ?',
      enonce: 'La question qui inquiète tout le monde.',
      options: [
        'Oui, toujours',
        'Non, presque jamais',
        'Seulement sur les noms propres',
      ],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Presque jamais. On les devine d’après le mot — ce qui vient avec le ' +
        'vocabulaire. Les livres d’apprentissage et cette application les écrivent ' +
        'pour que tu n’aies rien à deviner.',
    },
  ],

  aVoixHaute: [
    { ar: 'بَ', translit: 'ba', fr: 'b avec le son a' },
    { ar: 'بِ', translit: 'bi', fr: 'b avec le son i' },
    { ar: 'بُ', translit: 'bu', fr: 'b avec le son ou' },
    { ar: 'بَا', translit: 'bā', fr: 'a long' },
    { ar: 'بِي', translit: 'bī', fr: 'i long' },
    { ar: 'بُو', translit: 'bū', fr: 'ou long' },
    { ar: 'بَرْد', translit: 'bard', fr: 'le froid' },
    { ar: 'مُدَرِّس', translit: 'mudarris', fr: 'un enseignant' },
    { ar: 'سَيَّارَة', translit: 'sayyāra', fr: 'une voiture' },
  ],

  ateliers: [
    'Écris ب avec chacune des trois voyelles, puis lis les trois à voix haute.',
    'Prends un mot de la leçon et recopie-le sans les voyelles : saurais-tu encore le lire ?',
    'Trouve la différence de sens entre كَتَب et كَاتِب, puis dis-les l’un après l’autre.',
  ],
};
