/**
 * Lecon « Les pronoms » — premiers mots qu'on peut vraiment employer.
 *
 * Placee apres les voyelles, parce qu'on ne peut pas prononcer أَنْتَ sans
 * savoir ce que valent une fatha et un sukun.
 *
 * L'ancrage francais est ici tres net, et il porte toute la lecon : le
 * francais ne distingue pas le genre a la deuxieme personne, l'arabe si.
 * « Tu es » se dit autrement selon qu'on parle a un homme ou a une femme, et
 * c'est la seule idee vraiment nouvelle du lot.
 */

import type { Lecon } from './types';

export const pronoms: Lecon = {
  id: 'pronoms',
  ordre: 4,
  niveau: 'A1',
  chapitre: 'premiers-mots',
  titre: 'Les pronoms',
  titreAr: 'الضَّمَائِر',
  resume:
    'Dire je, tu, il, elle, nous, vous, ils — et comprendre pourquoi « tu » a ' +
    'deux formes.',

  sections: [
    {
      type: 'texte',
      contenu:
        'Les pronoms sont les premiers mots avec lesquels on fait des phrases. Et tu en ' +
        'connais déjà un : أَنَا, qui se dit « anā » et veut dire « je ».',
    },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['أَنَا', 'anā', 'je, moi'],
        ['أَنْتَ', 'anta', 'tu (à un homme)'],
        ['أَنْتِ', 'anti', 'tu (à une femme)'],
        ['هُوَ', 'huwa', 'il'],
        ['هِيَ', 'hiya', 'elle'],
        ['نَحْنُ', 'naḥnu', 'nous'],
        ['أَنْتُمْ', 'antum', 'vous'],
        ['هُمْ', 'hum', 'ils'],
      ],
    },
    { type: 'titre', contenu: 'La seule idée vraiment nouvelle' },
    {
      type: 'texte',
      contenu:
        'En français, « tu » est le même mot pour tout le monde. En arabe, non : on dit ' +
        'أَنْتَ à un homme et أَنْتِ à une femme. Le mot ne change que par **la voyelle ' +
        'finale** — une fatḥa pour le masculin, une kasra pour le féminin.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'أَنْتَ', translit: 'anta', fr: 'tu, à un homme', note: 'Fatḥa finale : le son « a ».' },
        { ar: 'أَنْتِ', translit: 'anti', fr: 'tu, à une femme', note: 'Kasra finale : le son « i ».' },
      ],
    },
    {
      type: 'piege',
      contenu:
        'C’est exactement ici que la leçon sur les voyelles paie. Sans les harakāt, ' +
        'أنت s’écrit pareil dans les deux cas, et seule la situation dit lequel c’est. ' +
        'Avec elles, tu lis le genre directement.',
    },
    { type: 'titre', contenu: 'Faire une phrase tout de suite' },
    {
      type: 'texte',
      contenu:
        'L’arabe n’emploie pas de verbe « être » au présent. Un pronom suivi d’un mot ' +
        'suffit donc à faire une phrase complète — tu peux t’en servir dès maintenant.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'أَنَا طَالِبٌ', translit: 'anā ṭālibun', fr: 'Je suis étudiant.' },
        { ar: 'هُوَ مُعَلِّمٌ', translit: 'huwa muʿallimun', fr: 'Il est enseignant.' },
        { ar: 'هِيَ صَدِيقَتِي', translit: 'hiya ṣadīqatī', fr: 'Elle est mon amie.' },
      ],
    },
    {
      type: 'regle',
      contenu:
        'Pronom + nom = phrase. Il n’y a rien à mettre entre les deux. C’est le sujet ' +
        'de la leçon sur la **phrase nominale**, plus loin dans le programme.',
    },
    { type: 'titre', contenu: 'Ce que la leçon ne dit pas encore' },
    {
      type: 'texte',
      contenu:
        'L’arabe a aussi un duel — une forme pour exactement **deux** personnes, ' +
        'distincte du pluriel — et un « elles » séparé de « ils ». Ils existent, ils ' +
        'sont réguliers, et ils viendront. Les huit pronoms ci-dessus couvrent la ' +
        'très grande majorité de ce que tu liras.',
    },
    { type: 'titre', contenu: 'Vocabulaire de la leçon' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['طَالِب', 'ṭālib', 'étudiant'],
        ['مُعَلِّم', 'muʿallim', 'enseignant'],
        ['صَدِيق', 'ṣadīq', 'ami'],
        ['هُنَا', 'hunā', 'ici'],
      ],
    },
  ],

  exercices: [
    {
      id: 'pron-1',
      lecon: 'pronoms',
      type: 'qcm',
      consigne: 'Comment dis-tu « je » en arabe ?',
      enonce: 'Le premier pronom de la leçon.',
      options: ['أَنْتَ', 'أَنَا', 'هُوَ'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'أَنَا (anā) veut dire « je ». أَنْتَ est « tu », هُوَ est « il ».',
    },
    {
      id: 'pron-2',
      lecon: 'pronoms',
      type: 'qcm',
      consigne: 'Tu parles à une femme. Quel pronom emploies-tu pour « tu » ?',
      enonce: 'Regarde la voyelle finale.',
      options: ['أَنْتَ', 'أَنْتِ'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'أَنْتِ (anti), avec une kasra finale, s’adresse à une femme. أَنْتَ (anta), ' +
        'avec une fatḥa, s’adresse à un homme.',
    },
    {
      id: 'pron-3',
      lecon: 'pronoms',
      type: 'qcm',
      consigne: 'Que veut dire هِيَ ?',
      enonce: 'هِيَ',
      options: ['il', 'elle', 'nous'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'هِيَ (hiya) veut dire « elle ». « Il » se dit هُوَ (huwa).',
    },
    {
      id: 'pron-4',
      lecon: 'pronoms',
      type: 'qcm',
      consigne: 'Qu’est-ce qui sépare أَنْتَ de أَنْتِ ?',
      enonce: 'أَنْتَ / أَنْتِ',
      options: [
        'Une lettre différente',
        'La voyelle de la dernière lettre',
        'L’ordre des lettres',
      ],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Les lettres sont identiques. Seule la voyelle finale change : fatḥa au ' +
        'masculin, kasra au féminin.',
    },
    {
      id: 'pron-5',
      lecon: 'pronoms',
      type: 'saisie',
      consigne: 'Écris « je » en arabe.',
      enonce: 'anā',
      reponses: ['أَنَا', 'انا'],
      tolerance: 'consonnes',
      indice: 'Trois lettres : alif, nūn, alif.',
      explication: 'أَنَا (anā) : alif, nūn, alif.',
    },
    {
      id: 'pron-6',
      lecon: 'pronoms',
      type: 'saisie',
      consigne: 'Écris « il » en arabe.',
      enonce: 'huwa',
      reponses: ['هُوَ', 'هو'],
      tolerance: 'consonnes',
      indice: 'Deux lettres : hāʾ et wāw.',
      explication: 'هُوَ (huwa) : ه puis و, qui ne s’attache pas à la suite.',
    },
    {
      id: 'pron-7',
      lecon: 'pronoms',
      type: 'trou',
      consigne: 'Complète : « Elle est enseignante. »',
      enonce: '___ مُعَلِّمَةٌ',
      reponses: ['هِيَ', 'هي'],
      tolerance: 'consonnes',
      indice: 'Le mot qui suit est au féminin.',
      explication:
        'هِيَ مُعَلِّمَةٌ. Le pronom s’accorde avec la personne dont on parle, et ' +
        'aucun verbe « être » ne vient s’intercaler.',
    },
    {
      id: 'pron-8',
      lecon: 'pronoms',
      type: 'ordre',
      consigne: 'Remets les mots dans l’ordre : « Je suis étudiant. »',
      enonce: 'Le pronom vient en premier.',
      segments: ['أَنَا', 'طَالِبٌ'],
      tolerance: 'consonnes',
      explication:
        'أَنَا طَالِبٌ. Rien entre les deux : la phrase est complète sans verbe.',
    },
    {
      id: 'pron-9',
      lecon: 'pronoms',
      type: 'qcm',
      consigne: 'Que manque-t-il à أَنَا طَالِبٌ pour être une phrase ?',
      enonce: 'أَنَا طَالِبٌ',
      options: ['Un verbe « être »', 'Rien, elle est complète', 'Un article'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Rien. L’arabe n’emploie pas de verbe « être » au présent : le pronom et le ' +
        'nom côte à côte forment déjà la phrase.',
    },
  ],

  aVoixHaute: [
    { ar: 'أَنَا', translit: 'anā', fr: 'je' },
    { ar: 'أَنْتَ', translit: 'anta', fr: 'tu, à un homme' },
    { ar: 'أَنْتِ', translit: 'anti', fr: 'tu, à une femme' },
    { ar: 'هُوَ', translit: 'huwa', fr: 'il' },
    { ar: 'هِيَ', translit: 'hiya', fr: 'elle' },
    { ar: 'نَحْنُ', translit: 'naḥnu', fr: 'nous' },
    { ar: 'أَنَا طَالِبٌ', translit: 'anā ṭālibun', fr: 'Je suis étudiant.' },
    { ar: 'هُوَ مُعَلِّمٌ', translit: 'huwa muʿallimun', fr: 'Il est enseignant.' },
  ],

  ateliers: [
    'Écris les huit pronoms, puis dis chacun à voix haute en pensant à qui tu parles.',
    'Fais trois phrases sur toi, avec أَنَا et un mot du vocabulaire.',
    'Dis la même phrase à un homme puis à une femme : qu’est-ce qui change ?',
  ],
};
