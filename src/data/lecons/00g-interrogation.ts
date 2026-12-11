/**
 * Lecon « Poser une question ».
 *
 * Sans elle, on ne peut rien demander — ni son chemin, ni un prix, ni le nom
 * de quelqu'un. C'est l'un des quatre trous que la mesure du programme avait
 * fait apparaitre, et le plus handicapant a l'usage.
 *
 * L'ancrage francais est fort : le francais pose une question par
 * l'intonation seule (« tu viens ? »), et l'arabe fait de meme — a ceci pres
 * qu'il peut aussi poser un mot devant, ce que le francais fait avec
 * « est-ce que ».
 */

import type { Lecon } from './types';

export const interrogation: Lecon = {
  id: 'interrogation',
  ordre: 9,
  niveau: 'A1',
  chapitre: 'phrase',
  titre: 'Poser une question',
  titreAr: 'الاسْتِفْهَام',
  resume: 'Demander qui, quoi, où, quand, comment, combien — et répondre par oui ou non.',

  sections: [
    {
      type: 'texte',
      contenu:
        'En français, « est-ce que » transforme n’importe quelle phrase en question sans ' +
        'rien déplacer. L’arabe a exactement cela : un petit mot qu’on pose devant, et ' +
        'la phrase ne bouge pas.',
    },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Emploi'],
      lignes: [
        ['هَلْ', 'hal', 'est-ce que… ? (question ouverte à oui/non)'],
        ['أَ', 'a-', 'même rôle, collé au mot suivant'],
      ],
    },
    {
      type: 'exemples',
      items: [
        { ar: 'هَلْ أَنْتَ طَالِبٌ', translit: 'hal anta ṭālibun', fr: 'Es-tu étudiant ?' },
        { ar: 'هَلْ هَذَا كِتَابٌ', translit: 'hal hādhā kitābun', fr: 'Est-ce que ceci est un livre ?' },
      ],
    },
    {
      type: 'regle',
      contenu:
        'On répond par **نَعَمْ** (naʿam, oui) ou **لَا** (lā, non). Rien d’autre à ' +
        'changer dans la phrase : هَلْ se pose devant, et c’est tout.',
    },
    { type: 'titre', contenu: 'Les mots qui demandent une vraie réponse' },
    {
      type: 'texte',
      contenu:
        'Pour demander autre chose qu’un oui ou un non, l’arabe emploie un mot ' +
        'interrogatif placé **en tête**, comme le français placé de même : « où vas-tu ? », ' +
        '« combien ça coûte ? ».',
    },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['مَنْ', 'man', 'qui ?'],
        ['مَا', 'mā', 'quoi ? (devant un nom)'],
        ['مَاذَا', 'mādhā', 'quoi ? (devant un verbe)'],
        ['أَيْنَ', 'ayna', 'où ?'],
        ['مَتَى', 'matā', 'quand ?'],
        ['كَيْفَ', 'kayfa', 'comment ?'],
        ['كَمْ', 'kam', 'combien ?'],
        ['لِمَاذَا', 'limādhā', 'pourquoi ?'],
      ],
    },
    {
      type: 'exemples',
      items: [
        { ar: 'مَنْ هَذَا', translit: 'man hādhā', fr: 'Qui est-ce ?' },
        { ar: 'أَيْنَ الْبَيْتُ', translit: 'ayna l-baytu', fr: 'Où est la maison ?' },
        { ar: 'كَيْفَ حَالُكَ', translit: 'kayfa ḥāluka', fr: 'Comment vas-tu ?', note: 'Mot à mot : « comment est ton état ».' },
        { ar: 'كَمْ عُمْرُكَ', translit: 'kam ʿumruka', fr: 'Quel âge as-tu ?', note: 'Mot à mot : « combien est ton âge ».' },
      ],
    },
    { type: 'titre', contenu: 'Deux pièges de débutant' },
    {
      type: 'piege',
      contenu:
        'مَا et مَاذَا veulent tous deux dire « quoi », mais ne se posent pas devant la ' +
        'même chose. مَا précède un **nom** (مَا هَذَا : qu’est-ce que c’est ?), مَاذَا ' +
        'précède un **verbe** (مَاذَا تَقْرَأُ : que lis-tu ?).',
    },
    {
      type: 'texte',
      contenu:
        'L’autre piège est l’absence de verbe « être ». « Où est la maison ? » se dit ' +
        'avec deux mots seulement : أَيْنَ الْبَيْتُ. Chercher où placer « est » fait ' +
        'perdre du temps — il n’y est pas, comme dans toutes les phrases nominales.',
    },
    {
      type: 'regle',
      contenu:
        'Dans une question nominale, le mot interrogatif vient en tête et la phrase se ' +
        'termine aussitôt. Aucun verbe n’est attendu.',
    },
    { type: 'titre', contenu: 'Vocabulaire de la leçon' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['نَعَمْ', 'naʿam', 'oui'],
        ['لَا', 'lā', 'non'],
        ['اسْم', 'ism', 'nom'],
        ['عُمْر', 'ʿumr', 'âge'],
        ['حَال', 'ḥāl', 'état, santé'],
      ],
    },
  ],

  exercices: [
    {
      id: 'int-1',
      lecon: 'interrogation',
      type: 'qcm',
      consigne: 'Comment transformes-tu أَنْتَ طَالِبٌ en question ?',
      enonce: 'Sans rien déplacer.',
      options: ['طَالِبٌ أَنْتَ', 'هَلْ أَنْتَ طَالِبٌ', 'أَنْتَ هَلْ طَالِبٌ'],
      bonne: 1,
      tolerance: 'stricte',
      explication:
        'هَلْ se pose **devant** la phrase, qui ne bouge pas — exactement comme ' +
        '« est-ce que » en français.',
    },
    {
      id: 'int-2',
      lecon: 'interrogation',
      type: 'qcm',
      consigne: 'Quel mot emploies-tu pour demander « où ? »',
      enonce: '… est la maison ?',
      options: ['مَتَى', 'أَيْنَ', 'كَيْفَ'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'أَيْنَ (ayna) demande le lieu. مَتَى demande le moment, كَيْفَ la manière.',
    },
    {
      id: 'int-3',
      lecon: 'interrogation',
      type: 'qcm',
      consigne: 'Lequel se place devant un nom ?',
      enonce: '… هَذَا ؟',
      options: ['مَا', 'مَاذَا'],
      bonne: 0,
      tolerance: 'souple',
      explication:
        'مَا précède un nom : مَا هَذَا, « qu’est-ce que c’est ? ». مَاذَا précède un ' +
        'verbe.',
    },
    {
      id: 'int-4',
      lecon: 'interrogation',
      type: 'qcm',
      consigne: 'Combien de mots faut-il pour dire « Où est la maison ? »',
      enonce: 'Souviens-toi qu’il n’y a pas de verbe « être ».',
      options: ['Deux', 'Trois', 'Quatre'],
      bonne: 0,
      tolerance: 'souple',
      explication:
        'Deux : أَيْنَ الْبَيْتُ. Chercher où mettre « est » est une perte de temps, il ' +
        'n’existe pas au présent.',
    },
    {
      id: 'int-5',
      lecon: 'interrogation',
      type: 'saisie',
      consigne: 'Écris « Qui est-ce ? »',
      enonce: 'man hādhā',
      reponses: ['مَنْ هَذَا', 'من هذا'],
      tolerance: 'consonnes',
      indice: 'Deux mots, et pas de verbe.',
      explication: 'مَنْ هَذَا : « qui » puis « ceci ».',
    },
    {
      id: 'int-6',
      lecon: 'interrogation',
      type: 'saisie',
      consigne: 'Écris le mot qui veut dire « oui ».',
      enonce: 'naʿam',
      reponses: ['نَعَمْ', 'نعم'],
      tolerance: 'consonnes',
      explication: 'نَعَمْ (naʿam). Le non est لَا (lā).',
    },
    {
      id: 'int-7',
      lecon: 'interrogation',
      type: 'trou',
      consigne: 'Complète : « Comment vas-tu ? »',
      enonce: '___ حَالُكَ',
      reponses: ['كَيْفَ', 'كيف'],
      tolerance: 'consonnes',
      indice: 'On demande la manière.',
      explication:
        'كَيْفَ حَالُكَ, mot à mot « comment est ton état ». C’est le bonjour ordinaire.',
    },
    {
      id: 'int-8',
      lecon: 'interrogation',
      type: 'ordre',
      consigne: 'Remets les mots : « Est-ce que ceci est un livre ? »',
      enonce: 'La particule ouvre la question.',
      segments: ['هَلْ', 'هَذَا', 'كِتَابٌ'],
      tolerance: 'consonnes',
      explication: 'هَلْ هَذَا كِتَابٌ. La phrase هَذَا كِتَابٌ est intacte sous la particule.',
    },
    {
      id: 'int-9',
      lecon: 'interrogation',
      type: 'qcm',
      consigne: 'Que demande كَمْ عُمْرُكَ ?',
      enonce: 'كَمْ عُمْرُكَ',
      options: ['Ton nom', 'Ton âge', 'Ton adresse'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Mot à mot « combien est ton âge ». كَمْ demande une quantité, عُمْر est l’âge.',
    },
  ],

  aVoixHaute: [
    { ar: 'هَلْ أَنْتَ طَالِبٌ', translit: 'hal anta ṭālibun', fr: 'Es-tu étudiant ?' },
    { ar: 'مَنْ هَذَا', translit: 'man hādhā', fr: 'Qui est-ce ?' },
    { ar: 'أَيْنَ الْبَيْتُ', translit: 'ayna l-baytu', fr: 'Où est la maison ?' },
    { ar: 'كَيْفَ حَالُكَ', translit: 'kayfa ḥāluka', fr: 'Comment vas-tu ?' },
    { ar: 'كَمْ عُمْرُكَ', translit: 'kam ʿumruka', fr: 'Quel âge as-tu ?' },
    { ar: 'مَا هَذَا', translit: 'mā hādhā', fr: 'Qu’est-ce que c’est ?' },
    { ar: 'نَعَمْ', translit: 'naʿam', fr: 'oui' },
    { ar: 'لَا', translit: 'lā', fr: 'non' },
  ],

  ateliers: [
    'Écris cinq questions que tu poserais à quelqu’un que tu rencontres.',
    'Reprends trois phrases déjà apprises et mets هَلْ devant chacune.',
    'Pose une question avec chacun des mots interrogatifs du tableau.',
  ],
};
