/**
 * Lecon « L'imperatif » — demander, inviter, interdire.
 *
 * Dernier des six trous mesures. Sans lui on ne peut rien demander a
 * personne : ni « entre », ni « ecoute », ni « ne fais pas ».
 *
 * Elle vient apres l'inaccompli parce que l'imperatif s'en deduit — on ne
 * l'apprend pas separement, on le fabrique. Dire comment il se fabrique
 * evite d'avoir a memoriser une liste.
 */

import type { Lecon } from './types';

export const imperatif: Lecon = {
  id: 'imperatif',
  ordre: 12,
  niveau: 'A2',
  chapitre: 'verbe',
  titre: 'L’impératif',
  titreAr: 'الأَمْر',
  resume: 'Demander quelque chose à quelqu’un — et le lui interdire.',

  sections: [
    {
      type: 'texte',
      contenu:
        'En français, l’impératif est le présent amputé de son pronom : « tu entres » ' +
        'devient « entre ». L’arabe procède exactement de même, à partir de ' +
        'l’inaccompli.',
    },
    { type: 'titre', contenu: 'La fabrication, en trois gestes' },
    {
      type: 'texte',
      contenu:
        'Pars de l’inaccompli à la deuxième personne, par exemple تَكْتُبُ (tu écris).',
    },
    {
      type: 'tableau',
      entetes: ['Geste', 'Ce qu’on fait', 'Résultat'],
      lignes: [
        ['1', 'Retirer le préfixe تَـ', 'كْتُبُ'],
        ['2', 'Mettre un sukūn à la fin', 'كْتُبْ'],
        ['3', 'Ajouter un alif de départ, car on ne commence pas par un sukūn', 'اكْتُبْ'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'La voyelle de l’alif copie celle du milieu : كْتُبْ a un **ou**, donc اُكْتُبْ. ' +
        'Si le milieu porte un **a** ou un **i**, l’alif prend un i : اِفْتَحْ (ouvre).',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'اكْتُبْ', translit: 'uktub', fr: 'écris !' },
        { ar: 'اقْرَأْ', translit: 'iqraʾ', fr: 'lis !', note: 'Le tout premier mot révélé du Coran.' },
        { ar: 'افْتَحْ', translit: 'iftaḥ', fr: 'ouvre !' },
        { ar: 'اذْهَبْ', translit: 'idhhab', fr: 'va !' },
      ],
    },
    { type: 'titre', contenu: 'À qui l’on parle' },
    {
      type: 'texte',
      contenu:
        'Comme pour les pronoms, la forme change selon la personne à qui l’on s’adresse. ' +
        'Le français ne fait pas cette différence ; l’arabe la fait toujours.',
    },
    {
      type: 'tableau',
      entetes: ['À qui', 'Arabe', 'Transcription'],
      lignes: [
        ['à un homme', 'اكْتُبْ', 'uktub'],
        ['à une femme', 'اكْتُبِي', 'uktubī'],
        ['à deux personnes', 'اكْتُبَا', 'uktubā'],
        ['à plusieurs hommes', 'اكْتُبُوا', 'uktubū'],
      ],
    },
    { type: 'titre', contenu: 'Interdire' },
    {
      type: 'texte',
      contenu:
        'Pour dire « ne fais pas », on n’emploie **pas** l’impératif. On met لَا devant ' +
        'l’inaccompli, dont la finale passe au sukūn.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'لَا تَكْتُبْ', translit: 'lā taktub', fr: 'n’écris pas !' },
        { ar: 'لَا تَذْهَبْ', translit: 'lā tadhhab', fr: 'ne va pas !' },
      ],
    },
    {
      type: 'piege',
      contenu:
        'لَا تَكْتُبْ (n’écris pas) et لَا تَكْتُبُ (tu n’écris pas) ne diffèrent que par ' +
        'la dernière voyelle. Un sukūn interdit, une damma constate. C’est encore une ' +
        'finale qui porte tout le sens.',
    },
    { type: 'titre', contenu: 'Deux mots à connaître tout de suite' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['تَفَضَّلْ', 'tafaḍḍal', 'je t’en prie, entre, sers-toi'],
        ['اسْمَعْ', 'ismaʿ', 'écoute'],
        ['انْظُرْ', 'unẓur', 'regarde'],
        ['قُلْ', 'qul', 'dis'],
      ],
    },
    {
      type: 'texte',
      contenu:
        'تَفَضَّلْ est sans doute le mot le plus utile de cette leçon : il sert à offrir, ' +
        'à inviter à entrer, à tendre quelque chose. On l’entend vingt fois par jour.',
    },
  ],

  exercices: [
    {
      id: 'imp-1',
      lecon: 'imperatif',
      type: 'qcm',
      consigne: 'De quelle forme part-on pour fabriquer un impératif ?',
      enonce: 'Comme le français part du présent.',
      options: ['De l’accompli', 'De l’inaccompli', 'Du nom d’action'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'De l’inaccompli à la deuxième personne : on retire le préfixe et on ferme la ' +
        'finale.',
    },
    {
      id: 'imp-2',
      lecon: 'imperatif',
      type: 'qcm',
      consigne: 'Comment dit-on « lis ! » ?',
      enonce: 'C’est le premier mot révélé du Coran.',
      options: ['اقْرَأْ', 'تَقْرَأُ', 'قَرَأَ'],
      bonne: 0,
      tolerance: 'stricte',
      explication: 'اقْرَأْ (iqraʾ). تَقْرَأُ veut dire « tu lis », قَرَأَ « il a lu ».',
    },
    {
      id: 'imp-3',
      lecon: 'imperatif',
      type: 'qcm',
      consigne: 'Comment dit-on « n’écris pas » ?',
      enonce: 'L’interdiction n’emploie pas l’impératif.',
      options: ['لَا اكْتُبْ', 'لَا تَكْتُبْ'],
      bonne: 1,
      tolerance: 'stricte',
      explication:
        'لَا devant l’inaccompli, finale au sukūn : لَا تَكْتُبْ. L’impératif ne sert ' +
        'qu’à demander, jamais à interdire.',
    },
    {
      id: 'imp-4',
      lecon: 'imperatif',
      type: 'qcm',
      consigne: 'Qu’est-ce qui sépare لَا تَكْتُبْ de لَا تَكْتُبُ ?',
      enonce: 'Un seul signe.',
      options: [
        'La dernière voyelle : l’une interdit, l’autre constate',
        'Rien, les deux sont équivalentes',
        'Le temps du verbe',
      ],
      bonne: 0,
      tolerance: 'souple',
      explication:
        'Sukūn : « n’écris pas ». Damma : « tu n’écris pas ». Encore une finale qui ' +
        'porte tout le sens.',
    },
    {
      id: 'imp-5',
      lecon: 'imperatif',
      type: 'saisie',
      consigne: 'Écris « écris ! » à un homme.',
      enonce: 'uktub',
      reponses: ['اكْتُبْ', 'اكتب'],
      tolerance: 'consonnes',
      indice: 'Alif de départ, puis les trois consonnes.',
      explication: 'اكْتُبْ : l’alif porte un ou, copié de la voyelle du milieu.',
    },
    {
      id: 'imp-6',
      lecon: 'imperatif',
      type: 'saisie',
      consigne: 'Écris le mot qui sert à inviter quelqu’un à entrer.',
      enonce: 'tafaḍḍal',
      reponses: ['تَفَضَّلْ', 'تفضل'],
      tolerance: 'consonnes',
      explication: 'تَفَضَّلْ, le mot le plus utile de la leçon.',
    },
    {
      id: 'imp-7',
      lecon: 'imperatif',
      type: 'trou',
      consigne: 'Complète : « ne va pas ! »',
      enonce: 'لَا ___',
      reponses: ['تَذْهَبْ', 'تذهب'],
      tolerance: 'consonnes',
      indice: 'Inaccompli, deuxième personne, finale fermée.',
      explication: 'لَا تَذْهَبْ. On garde le préfixe تَـ, et la finale passe au sukūn.',
    },
    {
      id: 'imp-8',
      lecon: 'imperatif',
      type: 'ordre',
      consigne: 'Remets les gestes de fabrication dans l’ordre.',
      enonce: 'À partir de تَكْتُبُ.',
      segments: ['كْتُبُ', 'كْتُبْ', 'اكْتُبْ'],
      tolerance: 'consonnes',
      explication:
        'On retire le préfixe, on ferme la finale, puis on ajoute l’alif — parce qu’un ' +
        'mot ne peut pas commencer par un sukūn.',
    },
    {
      id: 'imp-9',
      lecon: 'imperatif',
      type: 'qcm',
      consigne: 'Comment dis-tu « écris ! » à une femme ?',
      enonce: 'Le français ne fait pas cette différence.',
      options: ['اكْتُبْ', 'اكْتُبِي', 'اكْتُبُوا'],
      bonne: 1,
      tolerance: 'stricte',
      explication: 'اكْتُبِي (uktubī). اكْتُبُوا s’adresse à plusieurs hommes.',
    },
  ],

  aVoixHaute: [
    { ar: 'اكْتُبْ', translit: 'uktub', fr: 'écris !' },
    { ar: 'اقْرَأْ', translit: 'iqraʾ', fr: 'lis !' },
    { ar: 'افْتَحْ', translit: 'iftaḥ', fr: 'ouvre !' },
    { ar: 'اسْمَعْ', translit: 'ismaʿ', fr: 'écoute !' },
    { ar: 'تَفَضَّلْ', translit: 'tafaḍḍal', fr: 'je t’en prie' },
    { ar: 'لَا تَكْتُبْ', translit: 'lā taktub', fr: 'n’écris pas !' },
    { ar: 'اكْتُبِي', translit: 'uktubī', fr: 'écris ! (à une femme)' },
  ],

  ateliers: [
    'Fabrique l’impératif de cinq verbes que tu connais, en suivant les trois gestes.',
    'Écris trois demandes et trois interdictions sur le même verbe.',
    'Dis la même demande à un homme, à une femme, puis à plusieurs.',
  ],
};
