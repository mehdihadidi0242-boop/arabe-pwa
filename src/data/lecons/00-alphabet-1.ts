/**
 * Lecon « Alphabet (1) » — les treize premieres lettres.
 *
 * Premiere lecon pour qui ne connait rien a l'arabe. Tout le reste du
 * programme supposait qu'on savait deja lire : c'etait un trou, signale par
 * quelqu'un qui voulait faire essayer l'application a un ami debutant.
 *
 * Les lettres sont groupees par **famille de trace** et non par ordre
 * alphabetique pur. C'est ainsi qu'on les apprend vraiment : ب ت ث sont un
 * seul dessin a trois ponctuations pres, et le voir une fois evite de
 * memoriser trois formes. Vingt-huit lettres deviennent alors huit dessins.
 *
 * La coupure a treize, et non a quatorze, garde les familles entieres. Un
 * compte rond au prix d'une famille coupee en deux serait un mauvais
 * echange.
 */

import type { Lecon } from './types';

export const alphabet1: Lecon = {
  id: 'alphabet-1',
  ordre: 1,
  niveau: 'A1',
  chapitre: 'ecriture',
  titre: 'L’alphabet (1)',
  titreAr: 'الحُرُوف',
  resume:
    'Reconnaître et tracer les treize premières lettres, groupées par forme ' +
    'plutôt qu’une par une.',

  sections: [
    {
      type: 'texte',
      contenu:
        'L’arabe s’écrit **de droite à gauche**. C’est la première chose à prendre, ' +
        'parce qu’elle change tout le reste : le début d’un mot est à droite, et la ' +
        'première lettre que tu cherches est celle qui est le plus loin de ton pouce ' +
        'habituel.',
    },
    {
      type: 'texte',
      contenu:
        'Il y a vingt-huit lettres. C’est moins effrayant qu’il n’y paraît : beaucoup ' +
        'se ressemblent deux par deux ou trois par trois, et ne diffèrent que par le ' +
        'nombre de points. Apprendre **un dessin** sert alors pour deux ou trois lettres.',
    },
    { type: 'titre', contenu: 'Une famille, trois lettres' },
    {
      type: 'texte',
      contenu:
        'Regarde ب، ت، ث. C’est trois fois le même creux. Un point dessous, deux points ' +
        'dessus, trois points dessus. Rien d’autre ne les sépare.',
    },
    {
      type: 'tableau',
      entetes: ['Lettre', 'Nom', 'Se prononce'],
      lignes: [
        ['ب', 'bāʾ', 'b, comme dans « bateau »'],
        ['ت', 'tāʾ', 't, comme dans « table »'],
        ['ث', 'thāʾ', 'th anglais de « think »'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'Les points ne sont **pas** une décoration. Ils sont la lettre : ب et ت ne se ' +
        'distinguent que par eux, exactement comme « d » et « b » en français ne se ' +
        'distinguent que par le côté du jambage.',
    },
    { type: 'titre', contenu: 'Les autres familles' },
    {
      type: 'texte',
      contenu:
        'Le même principe tient pour les suivantes. Apprends le dessin, puis compte ' +
        'les points.',
    },
    {
      type: 'tableau',
      entetes: ['Famille', 'Lettres', 'Noms'],
      lignes: [
        ['Le creux', 'ب ت ث', 'bāʾ, tāʾ, thāʾ'],
        ['La boucle', 'ج ح خ', 'jīm, ḥāʾ, khāʾ'],
        ['Le crochet', 'د ذ', 'dāl, dhāl'],
        ['La courbe', 'ر ز', 'rāʾ, zāy'],
        ['Les dents', 'س ش', 'sīn, shīn'],
        ['Le trait', 'ا', 'alif'],
      ],
    },
    {
      type: 'tableau',
      entetes: ['Lettre', 'Nom', 'Se prononce'],
      lignes: [
        ['ا', 'alif', 'un support, souvent le a long'],
        ['ج', 'jīm', 'dj, comme « djinn »'],
        ['ح', 'ḥāʾ', 'h soufflé, de la gorge'],
        ['خ', 'khāʾ', 'comme la jota espagnole'],
        ['د', 'dāl', 'd, comme « dame »'],
        ['ذ', 'dhāl', 'th anglais de « this »'],
        ['ر', 'rāʾ', 'r roulé, comme en espagnol'],
        ['ز', 'zāy', 'z, comme « zéro »'],
        ['س', 'sīn', 's, comme « sel »'],
        ['ش', 'shīn', 'ch, comme « chat »'],
      ],
    },
    { type: 'titre', contenu: 'Deux sons qui n’existent pas en français' },
    {
      type: 'texte',
      contenu:
        'ح et خ se font tous deux dans la gorge, et le français n’a ni l’un ni l’autre. ' +
        'خ est le plus facile : c’est le son de « Bach » en allemand. ح est plus profond, ' +
        'un souffle sans grattement — comme si tu embuais une vitre, mais fort.',
    },
    {
      type: 'piege',
      contenu:
        'Ne les remplace pas par un « h » muet à la française. En arabe, changer ح en ه ' +
        'change le mot, comme « poisson » et « poison » en français.',
    },
    { type: 'titre', contenu: 'Les lettres qui ne s’attachent pas à gauche' },
    {
      type: 'texte',
      contenu:
        'Les lettres se soudent entre elles, comme en écriture cursive française. Mais ' +
        'six d’entre elles refusent de s’attacher à la lettre **suivante**. Trois sont ' +
        'déjà dans cette leçon : ا، د، ذ، ر، ز.',
    },
    {
      type: 'exemples',
      items: [
        {
          ar: 'بَاب',
          translit: 'bāb',
          fr: 'une porte',
          note: 'ب et ا se touchent, puis ا refuse la suite : le second ب repart seul.',
        },
        {
          ar: 'دَرْس',
          translit: 'dars',
          fr: 'une leçon',
          note: 'د ne s’attache pas, puis ر non plus : trois morceaux détachés.',
        },
      ],
    },
    { type: 'titre', contenu: 'Vocabulaire de la leçon' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['بَاب', 'bāb', 'porte'],
        ['دَرْس', 'dars', 'leçon'],
        ['شَجَر', 'shajar', 'arbres'],
        ['بَرْد', 'bard', 'froid'],
        ['جَسَد', 'jasad', 'corps'],
      ],
    },
  ],

  exercices: [
    {
      id: 'alpha1-1',
      lecon: 'alphabet-1',
      type: 'qcm',
      consigne: 'Laquelle est la lettre « bāʾ » ?',
      enonce: 'Un seul point, et il est dessous.',
      options: ['ت', 'ب', 'ث'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'ب porte un point unique **sous** le creux. ت en porte deux dessus, ث trois.',
    },
    {
      id: 'alpha1-2',
      lecon: 'alphabet-1',
      type: 'qcm',
      consigne: 'Combien de points porte la lettre ث ?',
      enonce: 'ث',
      options: ['Un, dessous', 'Deux, dessus', 'Trois, dessus'],
      bonne: 2,
      tolerance: 'souple',
      explication: 'ث (thāʾ) porte trois points au-dessus du creux.',
    },
    {
      id: 'alpha1-3',
      lecon: 'alphabet-1',
      type: 'qcm',
      consigne: 'Quelle lettre se prononce comme la jota espagnole ?',
      enonce: 'Elle appartient à la famille de la boucle.',
      options: ['ج', 'ح', 'خ'],
      bonne: 2,
      tolerance: 'souple',
      explication:
        'خ (khāʾ) gratte dans la gorge, comme « Bach ». ح est un souffle sans ' +
        'grattement, et ج se prononce « dj ».',
    },
    {
      id: 'alpha1-4',
      lecon: 'alphabet-1',
      type: 'qcm',
      consigne: 'Laquelle de ces lettres ne s’attache pas à la lettre suivante ?',
      enonce: 'Elle coupe le mot en deux morceaux.',
      options: ['ب', 'س', 'د'],
      bonne: 2,
      tolerance: 'souple',
      explication:
        'د fait partie des six lettres qui refusent la soudure à gauche. ب et س ' +
        's’attachent des deux côtés.',
    },
    {
      id: 'alpha1-5',
      lecon: 'alphabet-1',
      type: 'saisie',
      consigne: 'Écris la lettre « tāʾ ».',
      enonce: 'Le creux, avec deux points au-dessus.',
      reponses: ['ت'],
      tolerance: 'consonnes',
      indice: 'Elle est dans la même famille que ب et ث.',
      explication: 'ت (tāʾ) : le creux surmonté de deux points.',
    },
    {
      id: 'alpha1-6',
      lecon: 'alphabet-1',
      type: 'saisie',
      consigne: 'Écris la lettre « shīn ».',
      enonce: 'Les dents, avec trois points au-dessus.',
      reponses: ['ش'],
      tolerance: 'consonnes',
      indice: 'Sans les points, ce serait س.',
      explication: 'ش (shīn) se prononce « ch » comme dans « chat ».',
    },
    {
      id: 'alpha1-7',
      lecon: 'alphabet-1',
      type: 'saisie',
      consigne: 'Comment s’appelle la lettre د ? Écris son nom en transcription.',
      enonce: 'د',
      reponses: ['dal', 'dāl'],
      tolerance: 'souple',
      explication: 'د se nomme « dāl » et se prononce comme le d de « dame ».',
    },
    {
      id: 'alpha1-8',
      lecon: 'alphabet-1',
      type: 'ordre',
      consigne: 'Remets ces lettres dans l’ordre de l’alphabet.',
      enonce: 'Les quatre premières lettres.',
      segments: ['ا', 'ب', 'ت', 'ث'],
      tolerance: 'consonnes',
      explication:
        'L’alphabet commence par alif, bāʾ, tāʾ, thāʾ. Attention : à l’écran, la ' +
        'première est à **droite**.',
    },
    {
      id: 'alpha1-9',
      lecon: 'alphabet-1',
      type: 'qcm',
      consigne: 'Dans quel sens lit-on l’arabe ?',
      enonce: 'La question la plus bête, et celle qui fait le plus d’erreurs.',
      options: ['De gauche à droite', 'De droite à gauche'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'De droite à gauche. Le début d’un mot est donc du côté droit — y compris ' +
        'dans les exercices de cette application.',
    },
  ],

  aVoixHaute: [
    { ar: 'أَلِف', translit: 'alif', fr: 'le nom de la lettre ا' },
    { ar: 'بَاء', translit: 'bāʾ', fr: 'le nom de la lettre ب' },
    { ar: 'تَاء', translit: 'tāʾ', fr: 'le nom de la lettre ت' },
    { ar: 'جِيم', translit: 'jīm', fr: 'le nom de la lettre ج' },
    { ar: 'حَاء', translit: 'ḥāʾ', fr: 'le nom de la lettre ح' },
    { ar: 'خَاء', translit: 'khāʾ', fr: 'le nom de la lettre خ' },
    { ar: 'سِين', translit: 'sīn', fr: 'le nom de la lettre س' },
    { ar: 'بَاب', translit: 'bāb', fr: 'une porte' },
    { ar: 'دَرْس', translit: 'dars', fr: 'une leçon' },
  ],

  ateliers: [
    'Écris les treize lettres de la leçon dans l’ordre, sans regarder le tableau.',
    'Choisis trois lettres et trace chacune dix fois, en partant toujours du même point.',
    'Repère dans la liste les lettres que tu confonds, et écris-les côte à côte.',
  ],
};
