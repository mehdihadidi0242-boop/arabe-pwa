/**
 * Lecon « Alphabet (2) » — les quinze dernieres lettres.
 *
 * Suite de la premiere : meme methode, les lettres groupees par famille de
 * trace. On y ajoute les emphatiques, qui n'ont pas d'equivalent francais et
 * qu'il vaut mieux rencontrer tot, et la soudure, qui explique pourquoi un
 * mot ecrit ne ressemble pas a la somme de ses lettres isolees.
 */

import type { Lecon } from './types';

export const alphabet2: Lecon = {
  id: 'alphabet-2',
  ordre: 2,
  niveau: 'A1',
  chapitre: 'ecriture',
  titre: 'L’alphabet (2)',
  titreAr: 'بَقِيَّة الحُرُوف',
  resume:
    'Les quinze lettres qui restent, les sons emphatiques, et pourquoi un mot ' +
    'écrit ne ressemble pas à ses lettres mises bout à bout.',

  sections: [
    {
      type: 'texte',
      contenu:
        'Même méthode que la leçon précédente : des familles, pas des lettres isolées. ' +
        'Quinze lettres restent, et elles tiennent en cinq dessins.',
    },
    {
      type: 'tableau',
      entetes: ['Famille', 'Lettres', 'Noms'],
      lignes: [
        ['Le ventre', 'ص ض', 'ṣād, ḍād'],
        ['La barre', 'ط ظ', 'ṭāʾ, ẓāʾ'],
        ['L’oreille', 'ع غ', 'ʿayn, ghayn'],
        ['Le rond', 'ف ق', 'fāʾ, qāf'],
        ['Les isolées', 'ك ل م ن ه و ي', 'kāf, lām, mīm, nūn, hāʾ, wāw, yāʾ'],
      ],
    },
    {
      type: 'tableau',
      entetes: ['Lettre', 'Nom', 'Se prononce'],
      lignes: [
        ['ص', 'ṣād', 's emphatique, bouche ronde'],
        ['ض', 'ḍād', 'd emphatique'],
        ['ط', 'ṭāʾ', 't emphatique'],
        ['ظ', 'ẓāʾ', 'dh emphatique'],
        ['ع', 'ʿayn', 'resserrement de la gorge'],
        ['غ', 'ghayn', 'r grasseyé, comme le r parisien'],
        ['ف', 'fāʾ', 'f, comme « fil »'],
        ['ق', 'qāf', 'k très en arrière de la bouche'],
        ['ك', 'kāf', 'k, comme « kilo »'],
        ['ل', 'lām', 'l, comme « lune »'],
        ['م', 'mīm', 'm, comme « main »'],
        ['ن', 'nūn', 'n, comme « nez »'],
        ['ه', 'hāʾ', 'h expiré, léger'],
        ['و', 'wāw', 'w de « week-end », ou le ou long'],
        ['ي', 'yāʾ', 'y de « yeux », ou le i long'],
      ],
    },
    { type: 'titre', contenu: 'Les emphatiques' },
    {
      type: 'texte',
      contenu:
        'ص، ض، ط، ظ sont les versions **lourdes** de س، د، ت، ذ. Le son part du même ' +
        'endroit, mais la langue s’aplatit et le fond de la bouche s’ouvre. Le résultat ' +
        'est plus sourd, comme si tu parlais la bouche pleine.',
    },
    {
      type: 'piege',
      contenu:
        'Un francophone entend d’abord ص et س comme un seul son. Ils distinguent ' +
        'pourtant des mots entiers. Ne cherche pas à les dire parfaitement tout de ' +
        'suite ; cherche d’abord à les **entendre** différents.',
    },
    { type: 'titre', contenu: 'La lettre que tu entendras le plus' },
    {
      type: 'texte',
      contenu:
        'ع (ʿayn) n’a aucun équivalent en français, et elle est partout. Ce n’est pas ' +
        'une voyelle : c’est un resserrement de la gorge, juste avant le son. L’arabe ' +
        'lui-même s’appelle العَرَبِيَّة, et commence par elle.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'عَرَبِيّ', translit: 'ʿarabī', fr: 'arabe' },
        { ar: 'عَيْن', translit: 'ʿayn', fr: 'un œil, une source' },
        { ar: 'غَرْب', translit: 'gharb', fr: 'l’ouest' },
      ],
    },
    { type: 'titre', contenu: 'La soudure' },
    {
      type: 'texte',
      contenu:
        'Une lettre change de forme selon sa place dans le mot. Ce n’est pas vingt-huit ' +
        'formes de plus à apprendre : le squelette reste, seule la liaison change — ' +
        'comme un « m » cursif français, qui n’a pas la même attaque en début et en ' +
        'milieu de mot.',
    },
    {
      type: 'tableau',
      entetes: ['Isolée', 'Au début', 'Au milieu', 'À la fin'],
      lignes: [
        ['ع', 'عـ', 'ـعـ', 'ـع'],
        ['م', 'مـ', 'ـمـ', 'ـم'],
        ['ك', 'كـ', 'ـكـ', 'ـك'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'Six lettres ne s’attachent **jamais** à la suivante : ا، د، ذ، ر، ز، و. ' +
        'Quand tu en croises une, le mot se coupe visuellement — sans pour autant ' +
        'être fini.',
    },
    { type: 'titre', contenu: 'Vocabulaire de la leçon' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['قَلَم', 'qalam', 'stylo'],
        ['كِتَاب', 'kitāb', 'livre'],
        ['مَاء', 'māʾ', 'eau'],
        ['لَيْل', 'layl', 'nuit'],
        ['طَرِيق', 'ṭarīq', 'chemin'],
        ['صَدِيق', 'ṣadīq', 'ami'],
      ],
    },
  ],

  exercices: [
    {
      id: 'alpha2-1',
      lecon: 'alphabet-2',
      type: 'qcm',
      consigne: 'Laquelle est la lettre « ʿayn » ?',
      enonce: 'Celle qui n’a aucun équivalent en français.',
      options: ['غ', 'ع', 'ح'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'ع (ʿayn) est sans point. غ (ghayn) est la même forme avec un point au-dessus.',
    },
    {
      id: 'alpha2-2',
      lecon: 'alphabet-2',
      type: 'qcm',
      consigne: 'Quelle lettre est la version emphatique de س ?',
      enonce: 'Même son, mais la bouche s’ouvre et le son s’assourdit.',
      options: ['ش', 'ص', 'ز'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'ص (ṣād) est le س emphatique. ش se prononce « ch », et ز est un z ordinaire.',
    },
    {
      id: 'alpha2-3',
      lecon: 'alphabet-2',
      type: 'qcm',
      consigne: 'Combien de lettres refusent de s’attacher à la suivante ?',
      enonce: 'ا، د، ذ، ر، ز، و',
      options: ['Quatre', 'Six', 'Huit'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Six : ا، د، ذ، ر، ز، و. Elles coupent le mot sans le terminer.',
    },
    {
      id: 'alpha2-4',
      lecon: 'alphabet-2',
      type: 'qcm',
      consigne: 'Quelle lettre se prononce comme le r parisien ?',
      enonce: 'Elle est la sœur pointée de ع.',
      options: ['ر', 'غ', 'ق'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'غ (ghayn) grasseye comme le r français. ر, lui, se roule comme en espagnol.',
    },
    {
      id: 'alpha2-5',
      lecon: 'alphabet-2',
      type: 'saisie',
      consigne: 'Écris la lettre « mīm ».',
      enonce: 'Une petite boucle, avec une queue qui descend.',
      reponses: ['م'],
      tolerance: 'consonnes',
      explication: 'م (mīm) se prononce comme le m de « main ».',
    },
    {
      id: 'alpha2-6',
      lecon: 'alphabet-2',
      type: 'saisie',
      consigne: 'Écris le mot « stylo » en arabe.',
      enonce: 'qalam',
      reponses: ['قَلَم', 'قلم'],
      tolerance: 'consonnes',
      indice: 'Trois lettres : qāf, lām, mīm.',
      explication: 'قَلَم (qalam) : ق puis ل puis م, toutes soudées.',
    },
    {
      id: 'alpha2-7',
      lecon: 'alphabet-2',
      type: 'saisie',
      consigne: 'Comment s’appelle la lettre ق ? Écris son nom en transcription.',
      enonce: 'ق',
      reponses: ['qaf', 'qāf'],
      tolerance: 'souple',
      explication: 'ق se nomme « qāf » : un k formé très en arrière de la bouche.',
    },
    {
      id: 'alpha2-8',
      lecon: 'alphabet-2',
      type: 'ordre',
      consigne: 'Remets ces lettres dans l’ordre de l’alphabet.',
      enonce: 'Quatre lettres de la fin.',
      segments: ['ك', 'ل', 'م', 'ن'],
      tolerance: 'consonnes',
      explication: 'kāf, lām, mīm, nūn se suivent dans l’alphabet.',
    },
    {
      id: 'alpha2-9',
      lecon: 'alphabet-2',
      type: 'qcm',
      consigne: 'Pourquoi une lettre change-t-elle de forme dans un mot ?',
      enonce: 'عـ، ـعـ، ـع',
      options: [
        'Parce que ce sont des lettres différentes',
        'Parce qu’elle se soude à ses voisines',
        'Parce que la prononciation change',
      ],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'C’est la même lettre, avec une liaison à droite, à gauche, ou des deux côtés. ' +
        'Ni le nom ni le son ne changent.',
    },
  ],

  aVoixHaute: [
    { ar: 'عَيْن', translit: 'ʿayn', fr: 'un œil, une source' },
    { ar: 'قَاف', translit: 'qāf', fr: 'le nom de la lettre ق' },
    { ar: 'مِيم', translit: 'mīm', fr: 'le nom de la lettre م' },
    { ar: 'نُون', translit: 'nūn', fr: 'le nom de la lettre ن' },
    { ar: 'قَلَم', translit: 'qalam', fr: 'un stylo' },
    { ar: 'كِتَاب', translit: 'kitāb', fr: 'un livre' },
    { ar: 'صَدِيق', translit: 'ṣadīq', fr: 'un ami' },
    { ar: 'طَرِيق', translit: 'ṭarīq', fr: 'un chemin' },
  ],

  ateliers: [
    'Écris les six lettres qui ne s’attachent pas, puis un mot qui contient chacune.',
    'Trace ع au début, au milieu et à la fin d’un mot inventé, pour sentir la soudure.',
    'Lis à voix haute صَدِيق et سَدِيد : entends-tu la différence entre ص et س ?',
  ],
};
