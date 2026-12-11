/**
 * Lecon « Les demonstratifs » — montrer quelque chose.
 *
 * Elle tient dans le prolongement direct de la phrase nominale, et reprend
 * son piege sous un autre jour : هَذَا كِتَابٌ est une phrase, هَذَا الْكِتَابُ
 * n'en est pas une. C'est le meme article qui tranche, et le rencontrer deux
 * fois dans deux contextes vaut mieux que de le lire deux fois au meme
 * endroit.
 *
 * Rangee dans « premiers mots » : montrer un objet est une des premieres
 * choses qu'on fait dans une langue qu'on ne parle pas.
 */

import type { Lecon } from './types';

export const demonstratifs: Lecon = {
  id: 'demonstratifs',
  ordre: 6,
  niveau: 'A1',
  chapitre: 'premiers-mots',
  titre: 'Les démonstratifs',
  titreAr: 'أَسْمَاء الإِشَارَة',
  resume: 'Dire « ceci », « cela », « ce livre-ci » — et ne pas confondre avec une phrase.',

  sections: [
    {
      type: 'texte',
      contenu:
        'Montrer quelque chose est l’un des premiers gestes qu’on fait dans une langue ' +
        'qu’on ne parle pas encore. En arabe il suffit de quatre mots, et ils dépendent ' +
        'de deux choses : le genre de l’objet, et sa distance.',
    },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['هَذَا', 'hādhā', 'ceci, ce… -ci (masculin)'],
        ['هَذِهِ', 'hādhihi', 'ceci, cette… -ci (féminin)'],
        ['ذَلِكَ', 'dhālika', 'cela, ce… -là (masculin)'],
        ['تِلْكَ', 'tilka', 'cela, cette… -là (féminin)'],
      ],
    },
    {
      type: 'texte',
      contenu:
        'Le français fait la même distinction, mais mollement : « ce livre-ci » et ' +
        '« ce livre-là » demandent une petite rallonge, et on s’en passe souvent. ' +
        'L’arabe a quatre mots distincts, et ne s’en passe pas.',
    },
    { type: 'titre', contenu: 'Le même piège qu’à la phrase nominale' },
    {
      type: 'texte',
      contenu:
        'Tu l’as déjà rencontré, et il revient ici intact. Tout dépend de l’article ' +
        'sur le mot qui suit : « un » ou « le ».',
    },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Mot à mot', 'Ce que c’est'],
      lignes: [
        ['هَذَا كِتَابٌ', 'ceci — un-livre', 'une phrase : « ceci est un livre »'],
        ['هَذَا الْكِتَابُ', 'ce — le-livre', 'pas une phrase : « ce livre-ci »'],
        ['هَذِهِ مَدْرَسَةٌ', 'ceci — une-école', 'une phrase : « ceci est une école »'],
        ['هَذِهِ الْمَدْرَسَةُ', 'cette — l’école', 'pas une phrase : « cette école-ci »'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'Démonstratif + mot **indéfini** = une phrase. Démonstratif + mot **défini** = ' +
        'un groupe de mots qui attend encore quelque chose.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'هَذَا كِتَابٌ', translit: 'hādhā kitābun', fr: 'Ceci est un livre.' },
        {
          ar: 'هَذَا الْكِتَابُ جَدِيدٌ',
          translit: 'hādhā l-kitābu jadīdun',
          fr: 'Ce livre-ci est nouveau.',
          note: 'Le groupe « ce livre-ci » devient sujet, et la phrase se termine par l’attribut.',
        },
        { ar: 'هَذِهِ بِنْتٌ', translit: 'hādhihi bintun', fr: 'Ceci est une fille.' },
        { ar: 'تِلْكَ مَدِينَةٌ كَبِيرَةٌ', translit: 'tilka madīnatun kabīratun', fr: 'Cela est une grande ville.' },
      ],
    },
    { type: 'titre', contenu: 'Une bizarrerie d’écriture' },
    {
      type: 'texte',
      contenu:
        'هَذَا se prononce « hādhā », avec un a long au milieu — mais il s’écrit sans ' +
        'le alif qui devrait le porter. C’est une survivance de l’orthographe ancienne, ' +
        'et elle touche une poignée de mots très fréquents.',
    },
    {
      type: 'piege',
      contenu:
        'N’écris pas هاذا. La forme juste est هَذَا, même si elle contredit ce que tu ' +
        'as appris sur les voyelles longues. Pareil pour ذَلِكَ, qui se dit « dhālika ».',
    },
    { type: 'titre', contenu: 'Vocabulaire de la leçon' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['كِتَاب', 'kitāb', 'livre'],
        ['قَلَم', 'qalam', 'stylo'],
        ['بَاب', 'bāb', 'porte'],
        ['مَدِينَة', 'madīna', 'ville'],
        ['كُرْسِيّ', 'kursī', 'chaise'],
      ],
    },
  ],

  exercices: [
    {
      id: 'dem-1',
      lecon: 'demonstratifs',
      type: 'qcm',
      consigne: 'Comment dis-tu « ceci » en montrant une fille ?',
      enonce: 'بِنْت est féminin.',
      options: ['هَذَا', 'هَذِهِ', 'ذَلِكَ'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'هَذِهِ (hādhihi) est le démonstratif féminin de proximité.',
    },
    {
      id: 'dem-2',
      lecon: 'demonstratifs',
      type: 'qcm',
      consigne: 'Laquelle des deux est une phrase complète ?',
      enonce: 'Regarde l’article sur le second mot.',
      options: ['هَذَا الْكِتَابُ', 'هَذَا كِتَابٌ'],
      bonne: 1,
      tolerance: 'stricte',
      explication:
        'هَذَا كِتَابٌ veut dire « ceci est un livre ». Avec l’article, هَذَا الْكِتَابُ ' +
        'ne dit plus que « ce livre-ci », et attend la suite.',
    },
    {
      id: 'dem-3',
      lecon: 'demonstratifs',
      type: 'qcm',
      consigne: 'Que veut dire تِلْكَ ?',
      enonce: 'تِلْكَ',
      options: ['ceci (féminin)', 'cela (féminin)', 'cela (masculin)'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'تِلْكَ désigne un objet féminin **éloigné**. De près, c’est هَذِهِ.',
    },
    {
      id: 'dem-4',
      lecon: 'demonstratifs',
      type: 'qcm',
      consigne: 'Quelle écriture de « hādhā » est correcte ?',
      enonce: 'Attention à la bizarrerie de la leçon.',
      options: ['هاذا', 'هَذَا'],
      bonne: 1,
      tolerance: 'stricte',
      explication:
        'هَذَا s’écrit sans le alif du a long, contre toute attente. C’est l’une des ' +
        'rares entorses à la règle des voyelles longues.',
    },
    {
      id: 'dem-5',
      lecon: 'demonstratifs',
      type: 'saisie',
      consigne: 'Écris « ceci est un stylo ».',
      enonce: 'hādhā qalamun',
      reponses: ['هَذَا قَلَمٌ', 'هذا قلم'],
      tolerance: 'consonnes',
      indice: 'Le second mot porte « un », pas « le ».',
      explication: 'هَذَا قَلَمٌ. Rien entre les deux mots, et pas d’article sur قَلَم.',
    },
    {
      id: 'dem-6',
      lecon: 'demonstratifs',
      type: 'saisie',
      consigne: 'Écris le démonstratif féminin de proximité.',
      enonce: 'hādhihi',
      reponses: ['هَذِهِ', 'هذه'],
      tolerance: 'consonnes',
      explication: 'هَذِهِ, pour montrer un objet féminin proche.',
    },
    {
      id: 'dem-7',
      lecon: 'demonstratifs',
      type: 'trou',
      consigne: 'Complète : « Cette ville-là est grande. »',
      enonce: '___ الْمَدِينَةُ كَبِيرَةٌ',
      reponses: ['تِلْكَ', 'تلك'],
      tolerance: 'consonnes',
      indice: 'Féminin, et éloigné.',
      explication:
        'تِلْكَ الْمَدِينَةُ كَبِيرَةٌ. Le groupe « cette ville-là » sert de sujet, et ' +
        'كَبِيرَةٌ est ce qu’on en dit.',
    },
    {
      id: 'dem-8',
      lecon: 'demonstratifs',
      type: 'ordre',
      consigne: 'Remets les mots : « Ce livre-ci est nouveau. »',
      enonce: 'Le démonstratif ouvre la phrase.',
      segments: ['هَذَا', 'الْكِتَابُ', 'جَدِيدٌ'],
      tolerance: 'consonnes',
      explication:
        'هَذَا الْكِتَابُ جَدِيدٌ. Les deux premiers mots forment le sujet, le troisième ' +
        'est l’attribut — et il porte « un », comme toujours.',
    },
    {
      id: 'dem-9',
      lecon: 'demonstratifs',
      type: 'qcm',
      consigne: 'Que manque-t-il à هَذِهِ الْمَدْرَسَةُ pour être une phrase ?',
      enonce: 'هَذِهِ الْمَدْرَسَةُ',
      options: [
        'Rien, elle est complète',
        'Un mot indéfini qui dise quelque chose de cette école',
        'Un verbe « être »',
      ],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Les deux mots sont définis : on a nommé « cette école-ci » sans rien en dire. ' +
        'Il manque un attribut, par exemple كَبِيرَةٌ.',
    },
  ],

  aVoixHaute: [
    { ar: 'هَذَا كِتَابٌ', translit: 'hādhā kitābun', fr: 'Ceci est un livre.' },
    { ar: 'هَذِهِ بِنْتٌ', translit: 'hādhihi bintun', fr: 'Ceci est une fille.' },
    { ar: 'هَذَا الْكِتَابُ جَدِيدٌ', translit: 'hādhā l-kitābu jadīdun', fr: 'Ce livre-ci est nouveau.' },
    { ar: 'تِلْكَ مَدِينَةٌ كَبِيرَةٌ', translit: 'tilka madīnatun kabīratun', fr: 'Cela est une grande ville.' },
    { ar: 'ذَلِكَ بَابٌ', translit: 'dhālika bābun', fr: 'Cela est une porte.' },
  ],

  ateliers: [
    'Montre cinq objets autour de toi et dis « ceci est un… » pour chacun.',
    'Écris la même chose deux fois : une fois comme phrase, une fois comme groupe de mots.',
    'Reprends trois objets et éloigne-les : quel démonstratif change ?',
  ],
};
