/**
 * Lecon « Les chiffres et les nombres ».
 *
 * Derniere lecon du bloc debutant. Elle est utile tout de suite : des
 * chiffres, on en lit sur un prix, une plaque, une page, bien avant de
 * pouvoir lire une phrase.
 *
 * Son vrai contenu est un piege que personne n'annonce : un nombre arabe
 * s'ecrit **de gauche a droite**, a contresens du texte qui l'entoure. Qui
 * l'ignore lit tous les nombres a deux chiffres a l'envers, et ne comprend
 * pas pourquoi.
 */

import type { Lecon } from './types';

export const nombres: Lecon = {
  id: 'nombres',
  ordre: 5,
  niveau: 'A1',
  chapitre: 'premiers-mots',
  titre: 'Les chiffres et les nombres',
  titreAr: 'الأَرْقَام',
  resume:
    'Lire les chiffres arabes, compter jusqu’à dix, et éviter le piège du sens ' +
    'de lecture des nombres.',

  sections: [
    {
      type: 'texte',
      contenu:
        'Nos chiffres « 1, 2, 3 » s’appellent **chiffres arabes**, et c’est exact : ' +
        'l’Europe les a reçus du monde arabe. Mais l’arabe, lui, en emploie souvent ' +
        'd’autres, venus de l’Inde.',
    },
    {
      type: 'tableau',
      entetes: ['Chiffre arabe', 'Chez nous', 'Nom'],
      lignes: [
        ['٠', '0', 'ṣifr'],
        ['١', '1', 'wāḥid'],
        ['٢', '2', 'ithnān'],
        ['٣', '3', 'thalātha'],
        ['٤', '4', 'arbaʿa'],
        ['٥', '5', 'khamsa'],
        ['٦', '6', 'sitta'],
        ['٧', '7', 'sabʿa'],
        ['٨', '8', 'thamāniya'],
        ['٩', '9', 'tisʿa'],
      ],
    },
    {
      type: 'texte',
      contenu:
        'Deux méritent un regard : ٥ ressemble à notre 0, et ٦ ressemble à notre 7. ' +
        'C’est la source d’erreur la plus fréquente au début.',
    },
    {
      type: 'piege',
      contenu:
        '٥ vaut **cinq**, pas zéro. Le zéro, c’est ٠, un simple point. Et ٦ vaut ' +
        '**six**, pas sept.',
    },
    { type: 'titre', contenu: 'Le piège du sens de lecture' },
    {
      type: 'texte',
      contenu:
        'Voici la chose que presque personne n’annonce. Le texte arabe se lit de droite ' +
        'à gauche — mais les nombres, eux, s’écrivent **de gauche à droite**, comme les ' +
        'nôtres. Au milieu d’une phrase, ils vont donc à contresens.',
    },
    {
      type: 'tableau',
      entetes: ['Écrit', 'Se lit', 'Et non'],
      lignes: [
        ['١٢', 'douze', 'vingt-et-un'],
        ['٢٥', 'vingt-cinq', 'cinquante-deux'],
        ['١٩٨٤', 'mille neuf cent quatre-vingt-quatre', 'quatre mille huit cent quatre-vingt-onze'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'Un nombre se lit comme en français : le chiffre le plus à **gauche** est le ' +
        'plus fort. Le sens du texte ne s’applique pas aux nombres.',
    },
    { type: 'titre', contenu: 'Compter jusqu’à dix' },
    {
      type: 'tableau',
      entetes: ['Chiffre', 'Arabe', 'Transcription'],
      lignes: [
        ['١', 'وَاحِد', 'wāḥid'],
        ['٢', 'اثْنَان', 'ithnān'],
        ['٣', 'ثَلَاثَة', 'thalātha'],
        ['٤', 'أَرْبَعَة', 'arbaʿa'],
        ['٥', 'خَمْسَة', 'khamsa'],
        ['٦', 'سِتَّة', 'sitta'],
        ['٧', 'سَبْعَة', 'sabʿa'],
        ['٨', 'ثَمَانِيَة', 'thamāniya'],
        ['٩', 'تِسْعَة', 'tisʿa'],
        ['١٠', 'عَشَرَة', 'ʿashara'],
      ],
    },
    {
      type: 'texte',
      contenu:
        'Tu reconnais peut-être ثَلَاثَة et سِتَّة : « trois » et « six » se disent ' +
        'presque pareil dans plusieurs langues de la Méditerranée, et l’espagnol a ' +
        'gardé des mots arabes par centaines.',
    },
    {
      type: 'piege',
      contenu:
        'سِتَّة porte une shadda sur le ت : on tient la consonne, « sit-ta ». Sans le ' +
        'doublement, le mot n’est pas le même.',
    },
    { type: 'titre', contenu: 'Ce qui vient ensuite' },
    {
      type: 'texte',
      contenu:
        'L’accord des nombres avec ce qu’ils comptent est, en arabe, l’un des points ' +
        'les plus retors de la langue — au point que beaucoup d’arabophones le ' +
        'simplifient à l’oral. Il viendra bien plus tard. Pour l’instant, savoir ' +
        'compter et lire un prix suffit largement.',
    },
  ],

  exercices: [
    {
      id: 'num-1',
      lecon: 'nombres',
      type: 'qcm',
      consigne: 'Que vaut ٥ ?',
      enonce: '٥',
      options: ['Zéro', 'Cinq', 'Six'],
      bonne: 1,
      tolerance: 'souple',
      explication: '٥ vaut cinq. Le zéro est ٠, un simple point.',
    },
    {
      id: 'num-2',
      lecon: 'nombres',
      type: 'qcm',
      consigne: 'Comment se lit ٢٥ ?',
      enonce: '٢٥',
      options: ['Cinquante-deux', 'Vingt-cinq'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Vingt-cinq. Les nombres s’écrivent de gauche à droite, même dans un texte ' +
        'qui se lit de droite à gauche.',
    },
    {
      id: 'num-3',
      lecon: 'nombres',
      type: 'qcm',
      consigne: 'Quel chiffre arabe vaut six ?',
      enonce: 'Attention à celui qui ressemble à notre 7.',
      options: ['٧', '٦', '٥'],
      bonne: 1,
      tolerance: 'souple',
      explication: '٦ vaut six, bien qu’il ressemble à notre 7. ٧ vaut sept.',
    },
    {
      id: 'num-4',
      lecon: 'nombres',
      type: 'qcm',
      consigne: 'Comment dit-on « trois » ?',
      enonce: '٣',
      options: ['ثَلَاثَة', 'أَرْبَعَة', 'خَمْسَة'],
      bonne: 0,
      tolerance: 'souple',
      explication: 'ثَلَاثَة (thalātha) vaut trois. أَرْبَعَة est quatre, خَمْسَة cinq.',
    },
    {
      id: 'num-5',
      lecon: 'nombres',
      type: 'saisie',
      consigne: 'Écris « cinq » en arabe, en lettres.',
      enonce: '٥',
      reponses: ['خَمْسَة', 'خمسة'],
      tolerance: 'consonnes',
      indice: 'Quatre lettres : khāʾ, mīm, sīn, tāʾ marbūṭa.',
      explication: 'خَمْسَة (khamsa) : le م porte un sukūn.',
    },
    {
      id: 'num-6',
      lecon: 'nombres',
      type: 'saisie',
      consigne: 'Écris « deux » en arabe, en lettres.',
      enonce: '٢',
      reponses: ['اثْنَان', 'اثنان'],
      tolerance: 'consonnes',
      indice: 'Il commence par un alif.',
      explication: 'اثْنَان (ithnān) : alif, thāʾ, nūn, alif, nūn.',
    },
    {
      id: 'num-7',
      lecon: 'nombres',
      type: 'saisie',
      consigne: 'Que vaut ١٩٨٤ ? Écris le nombre en chiffres habituels.',
      enonce: '١٩٨٤',
      reponses: ['1984'],
      tolerance: 'souple',
      indice: 'Lis de gauche à droite, comme en français.',
      explication:
        '١٩٨٤ se lit 1984. Le chiffre le plus à gauche est le plus fort, exactement ' +
        'comme chez nous.',
    },
    {
      id: 'num-8',
      lecon: 'nombres',
      type: 'ordre',
      consigne: 'Remets ces nombres du plus petit au plus grand.',
      enonce: 'Trois chiffres arabes.',
      segments: ['٢', '٥', '٩'],
      tolerance: 'souple',
      explication: '٢ (deux), ٥ (cinq), ٩ (neuf).',
    },
    {
      id: 'num-9',
      lecon: 'nombres',
      type: 'qcm',
      consigne: 'Dans quel sens s’écrit un nombre en arabe ?',
      enonce: 'Le piège de la leçon.',
      options: [
        'De droite à gauche, comme le texte',
        'De gauche à droite, à contresens du texte',
      ],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'De gauche à droite. C’est la seule chose qui va dans ce sens au milieu d’un ' +
        'texte arabe, et l’ignorer fait lire tous les nombres à l’envers.',
    },
  ],

  aVoixHaute: [
    { ar: 'وَاحِد', translit: 'wāḥid', fr: 'un' },
    { ar: 'اثْنَان', translit: 'ithnān', fr: 'deux' },
    { ar: 'ثَلَاثَة', translit: 'thalātha', fr: 'trois' },
    { ar: 'أَرْبَعَة', translit: 'arbaʿa', fr: 'quatre' },
    { ar: 'خَمْسَة', translit: 'khamsa', fr: 'cinq' },
    { ar: 'سِتَّة', translit: 'sitta', fr: 'six' },
    { ar: 'سَبْعَة', translit: 'sabʿa', fr: 'sept' },
    { ar: 'ثَمَانِيَة', translit: 'thamāniya', fr: 'huit' },
    { ar: 'تِسْعَة', translit: 'tisʿa', fr: 'neuf' },
    { ar: 'عَشَرَة', translit: 'ʿashara', fr: 'dix' },
  ],

  ateliers: [
    'Compte de un à dix à voix haute, puis à l’envers.',
    'Écris ton année de naissance en chiffres arabes.',
    'Relève trois nombres autour de toi et écris-les en chiffres arabes.',
  ],
};
