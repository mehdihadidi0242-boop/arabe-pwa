/**
 * Lecon 1 — La phrase nominale.
 *
 * C'est la premiere brique du programme : sans verbe, elle isole l'accord et
 * la determination, qui reviendront partout ensuite. Le contraste
 * الطَّالِبُ كَبِيرٌ / الطَّالِبُ الْكَبِيرُ est le coeur de la lecon : c'est la
 * confusion qui empeche le plus souvent de lire une phrase correctement.
 */

import type { Lecon } from './types';

export const phraseNominale: Lecon = {
  id: 'phrase-nominale',
  ordre: 6,
  niveau: 'A1',
  chapitre: 'phrase',
  titre: 'La phrase nominale',
  titreAr: 'الجُمْلَة الاسْمِيَّة',
  resume:
    'Dire « X est Y » sans verbe « être », et ne plus confondre une phrase ' +
    'avec un simple groupe de mots.',

  sections: [
    {
      type: 'texte',
      contenu:
        'En français, « est » n’est pas facultatif : « l’étudiant grand » ne veut rien ' +
        'dire. L’arabe fait l’inverse. Au présent, il n’a pas de verbe « être » du ' +
        'tout : on pose les deux mots côte à côte, et c’est déjà une phrase.',
    },
    {
      type: 'exemples',
      items: [
        {
          ar: 'الطَّالِبُ كَبِيرٌ',
          translit: 'aṭ-ṭālibu kabīrun',
          fr: "L'étudiant est grand.",
        },
        {
          ar: 'الْبَيْتُ جَمِيلٌ',
          translit: 'al-baytu jamīlun',
          fr: 'La maison est belle.',
        },
      ],
    },
    { type: 'titre', contenu: 'Deux petits mots que tu connais déjà' },
    {
      type: 'texte',
      contenu:
        'Le français distingue « le » de « un ». L’arabe aussi, mais il les écrit ' +
        'autrement : الـ se colle **devant** le mot, et « un » s’écrit **à la fin**, ' +
        'avec le double trait du tanwīn.',
    },
    {
      type: 'regle',
      contenu:
        'الـ collé devant = « **le / la** ». Tanwīn ـٌ à la fin = « **un / une** ». ' +
        'Un mot porte l’un ou l’autre, jamais les deux.',
    },
    {
      type: 'texte',
      contenu:
        'Et c’est tout ce qu’il faut pour lire la phrase. الطَّالِبُ كَبِيرٌ se lit mot à ' +
        'mot « l’étudiant — un-grand », ce qu’on dit en français « l’étudiant est ' +
        'grand ». Le second mot est toujours celui qui porte « un ».',
    },
    {
      type: 'exemples',
      items: [
        {
          ar: 'مُحَمَّدٌ طَالِبٌ',
          translit: 'muḥammadun ṭālibun',
          fr: 'Mohammed est étudiant.',
          note: 'Un prénom n’a pas besoin de « le » : il désigne déjà quelqu’un.',
        },
        {
          ar: 'أَنَا طَالِبٌ',
          translit: 'anā ṭālibun',
          fr: 'Je suis étudiant.',
          note: 'Comme en français, on peut commencer par un pronom.',
        },
        {
          ar: 'هُوَ مُعَلِّمٌ',
          translit: 'huwa muʿallimun',
          fr: 'Il est enseignant.',
        },
      ],
    },
    { type: 'titre', contenu: 'Le piège à ne jamais manquer' },
    {
      type: 'texte',
      contenu:
        'Si le second mot porte « le » au lieu de « un », ce n’est plus une phrase. ' +
        'Le français fait pareil : « l’étudiant le grand », ça ne se dit pas non plus. ' +
        'Un seul article sépare les deux.',
    },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Mot à mot', 'Ce que c’est'],
      lignes: [
        ['الطَّالِبُ كَبِيرٌ', 'l’étudiant — un-grand', 'une phrase : « l’étudiant est grand »'],
        [
          'الطَّالِبُ الْكَبِيرُ',
          'l’étudiant — le-grand',
          'pas une phrase : « le grand étudiant »',
        ],
        ['الْبَيْتُ جَمِيلٌ', 'la maison — une-belle', 'une phrase : « la maison est belle »'],
        ['الْبَيْتُ الْجَمِيلُ', 'la maison — la-belle', 'pas une phrase : « la belle maison »'],
      ],
    },
    {
      type: 'piege',
      contenu:
        'Avant de traduire, regarde **le second mot**. S’il a l’article, tu n’as pas ' +
        'une phrase sous les yeux mais un groupe de mots. C’est l’erreur qui coûte le ' +
        'plus cher au début, parce qu’elle ne se voit pas : la traduction obtenue a ' +
        'l’air correcte.',
    },
    { type: 'titre', contenu: 'L’accord' },
    {
      type: 'texte',
      contenu:
        'Comme en français on passe de « petit » à « petite », l’arabe accorde aussi ' +
        'l’adjectif. Au féminin, il ajoute un ة à la fin — et le « un » vient se ' +
        'poser dessus : ـَةٌ.',
    },
    {
      type: 'exemples',
      items: [
        {
          ar: 'الْمَدْرَسَةُ كَبِيرَةٌ',
          translit: 'al-madrasatu kabīratun',
          fr: "L'école est grande.",
          note: 'مَدْرَسَة est féminin, l’adjectif prend donc ة lui aussi.',
        },
        {
          ar: 'الْوَلَدُ صَغِيرٌ',
          translit: 'al-waladu ṣaghīrun',
          fr: 'Le garçon est petit.',
        },
        {
          ar: 'الْبِنْتُ صَغِيرَةٌ',
          translit: 'al-bintu ṣaghīratun',
          fr: 'La fille est petite.',
        },
      ],
    },
    { type: 'titre', contenu: 'Vocabulaire de la leçon' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['طَالِبٌ', 'ṭālib', 'étudiant'],
        ['مُعَلِّمٌ', 'muʿallim', 'enseignant'],
        ['بَيْتٌ', 'bayt', 'maison'],
        ['مَدْرَسَةٌ', 'madrasa', 'école'],
        ['وَلَدٌ', 'walad', 'garçon'],
        ['بِنْتٌ', 'bint', 'fille'],
        ['كَبِيرٌ', 'kabīr', 'grand'],
        ['صَغِيرٌ', 'ṣaghīr', 'petit'],
        ['جَمِيلٌ', 'jamīl', 'beau'],
        ['جَدِيدٌ', 'jadīd', 'nouveau'],
      ],
    },
    { type: 'titre', contenu: 'Les noms savants' },
    {
      type: 'texte',
      contenu:
        'Tu n’en as pas besoin pour les exercices, mais tu les croiseras dans les ' +
        'grammaires : le premier morceau s’appelle le **mubtadaʾ** (المُبْتَدَأ, ' +
        '« ce par quoi on commence ») et le second le **khabar** (الخَبَر, ' +
        '« la nouvelle »). Une phrase bâtie ainsi est dite **nominale**, parce ' +
        'qu’elle commence par un nom et non par un verbe.',
    },
  ],

  exercices: [
    {
      id: 'pn-1',
      lecon: 'phrase-nominale',
      type: 'qcm',
      consigne: 'Laquelle des deux est une phrase complète ?',
      enonce: 'Repère l’article sur le second mot.',
      options: ['الطَّالِبُ الْكَبِيرُ', 'الطَّالِبُ كَبِيرٌ'],
      bonne: 1,
      tolerance: 'stricte',
      explication:
        'Le second mot doit porter « un », pas « le ». Avec l’article, ' +
        'الطَّالِبُ الْكَبِيرُ ne veut plus dire « l’étudiant est grand » mais ' +
        '« le grand étudiant ».',
    },
    {
      id: 'pn-2',
      lecon: 'phrase-nominale',
      type: 'qcm',
      consigne: 'Que signifie cette suite de mots ?',
      enonce: 'الْبَيْتُ الْجَمِيلُ',
      options: ['La maison est belle.', 'la belle maison'],
      bonne: 1,
      tolerance: 'stricte',
      explication:
        'Les deux mots sont définis : ce n’est pas une phrase, mais un nom suivi de ' +
        'son adjectif. Pour dire « la maison est belle », il faut الْبَيْتُ جَمِيلٌ.',
    },
    {
      id: 'pn-3',
      lecon: 'phrase-nominale',
      type: 'saisie',
      consigne: 'Traduis en français.',
      enonce: 'الْوَلَدُ صَغِيرٌ',
      reponses: ['le garçon est petit', 'le garcon est petit'],
      tolerance: 'consonnes',
      explication: 'وَلَد « garçon », صَغِير « petit », sans verbe entre les deux.',
    },
    {
      id: 'pn-4',
      lecon: 'phrase-nominale',
      type: 'trou',
      consigne: 'Complète avec l’adjectif « grande », correctement accordé.',
      enonce: 'الْمَدْرَسَةُ ___',
      reponses: ['كَبِيرَةٌ', 'كبيرة'],
      tolerance: 'consonnes',
      indice: 'مَدْرَسَة est féminin.',
      explication:
        'مَدْرَسَة est féminin, l’adjectif prend donc le tāʾ marbūṭa : كَبِيرَةٌ. ' +
        'Sans lui, l’accord est faux.',
    },
    {
      id: 'pn-5',
      lecon: 'phrase-nominale',
      type: 'qcm',
      consigne: 'Choisis la forme qui s’accorde.',
      enonce: 'الْبِنْتُ ...',
      options: ['صَغِيرٌ', 'صَغِيرَةٌ', 'الصَّغِيرَةُ'],
      bonne: 1,
      tolerance: 'stricte',
      explication:
        'بِنْت est féminin : صَغِيرَةٌ. La troisième forme est définie, elle donnerait ' +
        '« la petite fille » au lieu de « la fille est petite ».',
    },
    {
      id: 'pn-6',
      lecon: 'phrase-nominale',
      type: 'ordre',
      consigne: 'Remets les mots dans l’ordre : « Je suis un nouvel étudiant. »',
      enonce: 'Je suis un nouvel étudiant.',
      segments: ['أَنَا', 'طَالِبٌ', 'جَدِيدٌ'],
      tolerance: 'consonnes',
      explication:
        'On commence par le pronom, puis vient ce qu’on en dit, et l’adjectif suit ' +
        'le nom ' +
        'qu’il qualifie — l’inverse du français.',
    },
    {
      id: 'pn-7',
      lecon: 'phrase-nominale',
      type: 'saisie',
      consigne: 'Traduis en arabe : « La maison est grande. »',
      enonce: 'Tu peux écrire sans les voyelles brèves.',
      reponses: ['الْبَيْتُ كَبِيرٌ', 'البيت كبير'],
      tolerance: 'consonnes',
      indice: 'بَيْت « maison », كَبِير « grand ».',
      explication:
        'الْبَيْتُ كَبِيرٌ : le premier mot défini par l’article, le second indéfini. ' +
        'Aucun verbe entre les deux.',
    },
    {
      id: 'pn-8',
      lecon: 'phrase-nominale',
      type: 'saisie',
      consigne: 'Traduis en arabe : « L’enseignant est nouveau. »',
      enonce: 'Tu peux écrire sans les voyelles brèves.',
      reponses: ['الْمُعَلِّمُ جَدِيدٌ', 'المعلّم جديد'],
      tolerance: 'souple',
      indice: 'مُعَلِّم porte une shadda sur le lām.',
      explication:
        'مُعَلِّم vient de la forme II : la shadda sur le lām fait partie du mot, ' +
        'elle n’est pas facultative ici.',
    },
  ],

  aVoixHaute: [
    { ar: 'الطَّالِبُ كَبِيرٌ', translit: 'aṭ-ṭālibu kabīrun', fr: "L'étudiant est grand." },
    { ar: 'الْمَدْرَسَةُ كَبِيرَةٌ', translit: 'al-madrasatu kabīratun', fr: "L'école est grande." },
    { ar: 'الْبَيْتُ جَمِيلٌ', translit: 'al-baytu jamīlun', fr: 'La maison est belle.' },
    { ar: 'أَنَا طَالِبٌ جَدِيدٌ', translit: 'anā ṭālibun jadīdun', fr: 'Je suis un nouvel étudiant.' },
    { ar: 'الْبِنْتُ صَغِيرَةٌ', translit: 'al-bintu ṣaghīratun', fr: 'La fille est petite.' },
  ],

  ateliers: [
    'Écris cinq phrases nominales avec le vocabulaire de la leçon, trois au masculin et deux au féminin.',
    'Pour chacune de tes phrases, écris aussi le groupe de mots correspondant (avec l’article sur l’adjectif) et traduis les deux.',
  ],
};
