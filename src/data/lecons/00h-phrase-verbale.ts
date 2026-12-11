/**
 * Lecon « La phrase verbale » — le pendant de la phrase nominale.
 *
 * Son absence etait le trou le plus etrange du programme : la lecon sur la
 * phrase nominale definit son objet par contraste avec la phrase verbale,
 * qui n'existait nulle part. On apprenait le verbe a l'accompli et a
 * l'inaccompli sans jamais voir comment on batit une phrase autour.
 *
 * Elle est rangee dans le chapitre du verbe, apres les deux temps, parce
 * qu'elle suppose de savoir conjuguer.
 */

import type { Lecon } from './types';

export const phraseVerbale: Lecon = {
  id: 'phrase-verbale',
  ordre: 12,
  niveau: 'A2',
  chapitre: 'verbe',
  titre: 'La phrase verbale',
  titreAr: 'الجُمْلَة الفِعْلِيَّة',
  resume:
    'Construire une phrase qui commence par le verbe, et comprendre pourquoi ' +
    'il ne s’accorde pas comme on s’y attend.',

  sections: [
    {
      type: 'texte',
      contenu:
        'Le français a un ordre quasi fixe : sujet, verbe, complément. « L’étudiant a ' +
        'écrit la leçon. » L’arabe classique préfère l’inverse : il commence par le ' +
        '**verbe**.',
    },
    {
      type: 'exemples',
      items: [
        {
          ar: 'كَتَبَ الطَّالِبُ الدَّرْسَ',
          translit: 'kataba ṭ-ṭālibu d-darsa',
          fr: 'L’étudiant a écrit la leçon.',
          note: 'Mot à mot : « a-écrit l’étudiant la-leçon ».',
        },
        {
          ar: 'ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ',
          translit: 'dhahaba l-waladu ilā l-madrasati',
          fr: 'Le garçon est allé à l’école.',
        },
      ],
    },
    {
      type: 'regle',
      contenu:
        'Verbe, puis sujet, puis complément. Le sujet d’une phrase verbale s’appelle le ' +
        '**fāʿil** (الفَاعِل) et se met au **nominatif** — la damma que tu connais.',
    },
    { type: 'titre', contenu: 'Ce qui surprend le plus' },
    {
      type: 'texte',
      contenu:
        'Quand le verbe est en tête, il ne prend **pas** la marque du pluriel, même si ' +
        'le sujet est pluriel. Il s’accorde seulement en genre.',
    },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Mot à mot', 'Français'],
      lignes: [
        ['كَتَبَ الطُّلَّابُ', 'a-écrit les-étudiants', 'Les étudiants ont écrit.'],
        ['كَتَبَتِ الْبَنَاتُ', 'a-écrit(fém.) les-filles', 'Les filles ont écrit.'],
        ['الطُّلَّابُ كَتَبُوا', 'les-étudiants ont-écrit', 'Les étudiants, eux, ont écrit.'],
      ],
    },
    {
      type: 'piege',
      contenu:
        'كَتَبَ الطُّلَّابُ n’est pas une faute : c’est la règle. Le verbe reste au ' +
        'singulier parce qu’il précède son sujet. Dès qu’on inverse et qu’on commence ' +
        'par le sujet, l’accord complet revient : الطُّلَّابُ كَتَبُوا.',
    },
    { type: 'titre', contenu: 'Les deux phrases, côte à côte' },
    {
      type: 'tableau',
      entetes: ['Type', 'Commence par', 'Exemple'],
      lignes: [
        ['Nominale', 'un nom', 'الطَّالِبُ كَبِيرٌ'],
        ['Verbale', 'un verbe', 'كَتَبَ الطَّالِبُ'],
      ],
    },
    {
      type: 'texte',
      contenu:
        'Le choix n’est pas indifférent. Commencer par le verbe raconte un fait ; ' +
        'commencer par le sujet le met en avant, comme le français le ferait avec ' +
        '« c’est l’étudiant qui a écrit ». L’arabe moderne, lui, commence souvent par ' +
        'le sujet, à la manière des langues européennes.',
    },
    { type: 'titre', contenu: 'Le complément' },
    {
      type: 'texte',
      contenu:
        'Ce que subit l’action s’appelle le **mafʿūl** (المَفْعُول) et se met à ' +
        'l’**accusatif** : une fatḥa, ou un tanwīn fatḥa s’il est indéfini.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'قَرَأَ الْوَلَدُ كِتَابًا', translit: 'qaraʾa l-waladu kitāban', fr: 'Le garçon a lu un livre.' },
        { ar: 'أَكَلَ الطَّالِبُ التُّفَّاحَةَ', translit: 'akala ṭ-ṭālibu t-tuffāḥata', fr: 'L’étudiant a mangé la pomme.' },
      ],
    },
    { type: 'titre', contenu: 'Vocabulaire de la leçon' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['كَتَبَ', 'kataba', 'il a écrit'],
        ['قَرَأَ', 'qaraʾa', 'il a lu'],
        ['ذَهَبَ', 'dhahaba', 'il est allé'],
        ['أَكَلَ', 'akala', 'il a mangé'],
        ['تُفَّاحَة', 'tuffāḥa', 'pomme'],
      ],
    },
  ],

  exercices: [
    {
      id: 'pv-1',
      lecon: 'phrase-verbale',
      type: 'qcm',
      consigne: 'Par quoi commence une phrase verbale ?',
      enonce: 'C’est ce qui la distingue de la phrase nominale.',
      options: ['Par le sujet', 'Par le verbe', 'Par le complément'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Par le verbe. Le sujet vient ensuite, puis le complément : كَتَبَ الطَّالِبُ الدَّرْسَ.',
    },
    {
      id: 'pv-2',
      lecon: 'phrase-verbale',
      type: 'qcm',
      consigne: 'Laquelle est correcte pour « Les étudiants ont écrit » ?',
      enonce: 'Le verbe est en tête.',
      options: ['كَتَبُوا الطُّلَّابُ', 'كَتَبَ الطُّلَّابُ'],
      bonne: 1,
      tolerance: 'stricte',
      explication:
        'Devant son sujet, le verbe reste au singulier. كَتَبُوا ne s’emploie que si le ' +
        'sujet est placé avant.',
    },
    {
      id: 'pv-3',
      lecon: 'phrase-verbale',
      type: 'qcm',
      consigne: 'À quel cas se met le sujet d’une phrase verbale ?',
      enonce: 'الطَّالِبُ dans كَتَبَ الطَّالِبُ',
      options: ['Nominatif', 'Accusatif', 'Génitif'],
      bonne: 0,
      tolerance: 'souple',
      explication: 'Au nominatif, marqué par une damma : الطَّالِبُ.',
    },
    {
      id: 'pv-4',
      lecon: 'phrase-verbale',
      type: 'qcm',
      consigne: 'À quel cas se met le complément ?',
      enonce: 'كِتَابًا dans قَرَأَ الْوَلَدُ كِتَابًا',
      options: ['Nominatif', 'Accusatif', 'Génitif'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'À l’accusatif : une fatḥa, ou un tanwīn fatḥa quand il est indéfini — ـًا.',
    },
    {
      id: 'pv-5',
      lecon: 'phrase-verbale',
      type: 'saisie',
      consigne: 'Écris « Le garçon est allé. »',
      enonce: 'dhahaba l-waladu',
      reponses: ['ذَهَبَ الْوَلَدُ', 'ذهب الولد'],
      tolerance: 'consonnes',
      indice: 'Le verbe d’abord.',
      explication: 'ذَهَبَ الْوَلَدُ : verbe, puis sujet au nominatif.',
    },
    {
      id: 'pv-6',
      lecon: 'phrase-verbale',
      type: 'saisie',
      consigne: 'Écris « il a lu » en arabe.',
      enonce: 'qaraʾa',
      reponses: ['قَرَأَ', 'قرأ'],
      tolerance: 'consonnes',
      explication: 'قَرَأَ (qaraʾa), à l’accompli, troisième personne du masculin singulier.',
    },
    {
      id: 'pv-7',
      lecon: 'phrase-verbale',
      type: 'trou',
      consigne: 'Complète : « L’étudiant a écrit la leçon. »',
      enonce: '___ الطَّالِبُ الدَّرْسَ',
      reponses: ['كَتَبَ', 'كتب'],
      tolerance: 'consonnes',
      indice: 'La place vide est en tête : c’est celle du verbe.',
      explication: 'كَتَبَ الطَّالِبُ الدَّرْسَ.',
    },
    {
      id: 'pv-8',
      lecon: 'phrase-verbale',
      type: 'ordre',
      consigne: 'Remets les mots : « Le garçon a lu un livre. »',
      enonce: 'Verbe, sujet, complément.',
      segments: ['قَرَأَ', 'الْوَلَدُ', 'كِتَابًا'],
      tolerance: 'consonnes',
      explication: 'قَرَأَ الْوَلَدُ كِتَابًا. Le complément ferme la phrase, à l’accusatif.',
    },
    {
      id: 'pv-9',
      lecon: 'phrase-verbale',
      type: 'qcm',
      consigne: 'Quelle nuance apporte الطُّلَّابُ كَتَبُوا par rapport à كَتَبَ الطُّلَّابُ ?',
      enonce: 'Les deux sont correctes.',
      options: [
        'Aucune, c’est le même sens',
        'Elle met le sujet en avant',
        'Elle change le temps du verbe',
      ],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Commencer par le sujet le met en relief, comme « ce sont les étudiants qui ont ' +
        'écrit ». Et dans cet ordre, le verbe reprend sa marque de pluriel.',
    },
  ],

  aVoixHaute: [
    { ar: 'كَتَبَ الطَّالِبُ الدَّرْسَ', translit: 'kataba ṭ-ṭālibu d-darsa', fr: 'L’étudiant a écrit la leçon.' },
    { ar: 'ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ', translit: 'dhahaba l-waladu ilā l-madrasati', fr: 'Le garçon est allé à l’école.' },
    { ar: 'قَرَأَ الْوَلَدُ كِتَابًا', translit: 'qaraʾa l-waladu kitāban', fr: 'Le garçon a lu un livre.' },
    { ar: 'كَتَبَ الطُّلَّابُ', translit: 'kataba ṭ-ṭullābu', fr: 'Les étudiants ont écrit.' },
    { ar: 'الطُّلَّابُ كَتَبُوا', translit: 'aṭ-ṭullābu katabū', fr: 'Les étudiants, eux, ont écrit.' },
  ],

  ateliers: [
    'Écris trois phrases verbales sur ta journée, verbe en tête.',
    'Reprends-les en commençant par le sujet : qu’est-ce qui change au verbe ?',
    'Repère dans un texte arabe cinq phrases qui commencent par un verbe.',
  ],
};
