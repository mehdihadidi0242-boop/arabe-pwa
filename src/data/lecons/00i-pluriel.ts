/**
 * Lecon « Le pluriel » — dont le pluriel brise, incontournable.
 *
 * C'etait le trou le plus couteux du programme. Le pluriel brise touche la
 * majorite des noms courants, il ne s'ajoute pas a la fin du mot mais
 * reorganise ses voyelles, et aucune regle ne le predit avec certitude. Qui
 * l'ignore bute sur un mot sur deux dans un texte reel, en croyant avoir
 * affaire a du vocabulaire inconnu.
 *
 * La lecon dit donc clairement une chose desagreable : le pluriel brise
 * s'apprend avec le mot. Le taire pour ne pas decourager ferait perdre bien
 * plus de temps que de l'annoncer.
 */

import type { Lecon } from './types';

export const pluriel: Lecon = {
  id: 'pluriel',
  ordre: 14,
  niveau: 'A2',
  chapitre: 'nombre',
  titre: 'Le pluriel',
  titreAr: 'الجَمْع',
  resume:
    'Les deux pluriels réguliers, et surtout le pluriel brisé, qui ne s’ajoute ' +
    'pas à la fin du mot mais le refond.',

  sections: [
    {
      type: 'texte',
      contenu:
        'Le français met un « s » et n’en parle plus. L’arabe a trois façons de faire le ' +
        'pluriel, et la troisième n’ajoute rien : elle **reconstruit** le mot.',
    },
    { type: 'titre', contenu: 'Les deux pluriels réguliers' },
    {
      type: 'texte',
      contenu:
        'Ceux-là s’ajoutent à la fin, comme un « s ». Le pluriel masculin sain sert pour ' +
        'des personnes de sexe masculin ; le féminin sain, pour les mots en ة.',
    },
    {
      type: 'tableau',
      entetes: ['Singulier', 'Pluriel', 'Français'],
      lignes: [
        ['مُعَلِّم', 'مُعَلِّمُونَ', 'enseignant → enseignants'],
        ['مُسْلِم', 'مُسْلِمُونَ', 'musulman → musulmans'],
        ['مُعَلِّمَة', 'مُعَلِّمَات', 'enseignante → enseignantes'],
        ['طَالِبَة', 'طَالِبَات', 'étudiante → étudiantes'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'Masculin sain : on ajoute **ـُونَ**. Féminin sain : le ة tombe et on ajoute ' +
        '**ـَات**. Ces deux-là se devinent, et ils sont la minorité.',
    },
    { type: 'titre', contenu: 'Le pluriel brisé' },
    {
      type: 'texte',
      contenu:
        'C’est le plus courant, et il ne ressemble à rien de ce que fait le français. ' +
        'Le mot n’est pas allongé : ses consonnes restent, ses voyelles changent de ' +
        'place et de nature. Comparable, de loin, à « œil → yeux » ou à l’anglais ' +
        '« man → men », mais appliqué à la majorité des noms.',
    },
    {
      type: 'tableau',
      entetes: ['Singulier', 'Pluriel', 'Français'],
      lignes: [
        ['كِتَاب', 'كُتُب', 'livre → livres'],
        ['قَلَم', 'أَقْلَام', 'stylo → stylos'],
        ['بَيْت', 'بُيُوت', 'maison → maisons'],
        ['وَلَد', 'أَوْلَاد', 'garçon → garçons'],
        ['طَالِب', 'طُلَّاب', 'étudiant → étudiants'],
        ['مَدِينَة', 'مُدُن', 'ville → villes'],
        ['رَجُل', 'رِجَال', 'homme → hommes'],
      ],
    },
    {
      type: 'piege',
      contenu:
        'Les trois consonnes du singulier se retrouvent dans le pluriel, toujours dans ' +
        'le même ordre : ك-ت-ب donne كِتَاب et كُتُب. Si tu cherches un mot dans un ' +
        'dictionnaire, c’est par ces consonnes-là qu’il est rangé.',
    },
    {
      type: 'texte',
      contenu:
        'Il existe des schémas fréquents — أَفْعَال comme أَقْلَام, فُعُول comme بُيُوت — ' +
        'mais aucun ne se déduit du singulier à coup sûr. **Le pluriel brisé s’apprend ' +
        'avec le mot**, comme le genre d’un nom en allemand. Un dictionnaire sérieux le ' +
        'donne toujours à côté du singulier.',
    },
    { type: 'titre', contenu: 'La règle qui surprend' },
    {
      type: 'texte',
      contenu:
        'Un pluriel d’objets — tout ce qui n’est pas une personne — est traité par la ' +
        'grammaire comme un **féminin singulier**. L’adjectif et le verbe s’accordent ' +
        'donc au féminin singulier, pas au pluriel.',
    },
    {
      type: 'exemples',
      items: [
        {
          ar: 'الْكُتُبُ جَدِيدَةٌ',
          translit: 'al-kutubu jadīdatun',
          fr: 'Les livres sont nouveaux.',
          note: 'Mot à mot : « les-livres nouvelle ». L’adjectif est au féminin singulier.',
        },
        { ar: 'الْبُيُوتُ كَبِيرَةٌ', translit: 'al-buyūtu kabīratun', fr: 'Les maisons sont grandes.' },
        {
          ar: 'الطُّلَّابُ كِبَارٌ',
          translit: 'aṭ-ṭullābu kibārun',
          fr: 'Les étudiants sont grands.',
          note: 'Ce sont des personnes : l’accord se fait bien au pluriel.',
        },
      ],
    },
    {
      type: 'regle',
      contenu:
        'Pluriel de **choses** → accord au féminin singulier. Pluriel de **personnes** → ' +
        'accord au pluriel.',
    },
    { type: 'titre', contenu: 'Vocabulaire de la leçon' },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['كُتُب', 'kutub', 'livres'],
        ['أَقْلَام', 'aqlām', 'stylos'],
        ['بُيُوت', 'buyūt', 'maisons'],
        ['مُدُن', 'mudun', 'villes'],
        ['رِجَال', 'rijāl', 'hommes'],
      ],
    },
  ],

  exercices: [
    {
      id: 'plu-1',
      lecon: 'pluriel',
      type: 'qcm',
      consigne: 'Quel est le pluriel de كِتَاب ?',
      enonce: 'Les trois consonnes restent, les voyelles changent.',
      options: ['كِتَابَات', 'كُتُب', 'كِتَابُونَ'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'كُتُب est un pluriel brisé : ك-ت-ب se retrouvent, mais les voyelles sont ' +
        'refaites.',
    },
    {
      id: 'plu-2',
      lecon: 'pluriel',
      type: 'qcm',
      consigne: 'Comment forme-t-on le pluriel de طَالِبَة ?',
      enonce: 'C’est un mot féminin en ة.',
      options: ['طَالِبَات', 'طَالِبُونَ', 'طُلَّاب'],
      bonne: 0,
      tolerance: 'souple',
      explication: 'Le ة tombe et ـَات s’ajoute : طَالِبَات, le pluriel féminin sain.',
    },
    {
      id: 'plu-3',
      lecon: 'pluriel',
      type: 'qcm',
      consigne: 'Comment accorde-t-on un adjectif avec « les livres » ?',
      enonce: 'الْكُتُبُ …',
      options: ['Au masculin pluriel', 'Au féminin singulier', 'Au masculin singulier'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Un pluriel de choses s’accorde au féminin singulier : الْكُتُبُ جَدِيدَةٌ.',
    },
    {
      id: 'plu-4',
      lecon: 'pluriel',
      type: 'qcm',
      consigne: 'Peut-on deviner un pluriel brisé à partir du singulier ?',
      enonce: 'La question honnête de la leçon.',
      options: [
        'Oui, une règle le donne',
        'Non, il s’apprend avec le mot',
        'Oui, sauf pour les mots féminins',
      ],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Des schémas reviennent souvent, mais aucun ne se déduit à coup sûr. Il ' +
        's’apprend avec le mot, comme le genre d’un nom allemand.',
    },
    {
      id: 'plu-5',
      lecon: 'pluriel',
      type: 'saisie',
      consigne: 'Écris le pluriel de بَيْت.',
      enonce: 'bayt → ?',
      reponses: ['بُيُوت', 'بيوت'],
      tolerance: 'consonnes',
      indice: 'Schéma فُعُول.',
      explication: 'بُيُوت (buyūt). Les consonnes ب-ي-ت sont conservées.',
    },
    {
      id: 'plu-6',
      lecon: 'pluriel',
      type: 'saisie',
      consigne: 'Écris le pluriel de مُعَلِّم.',
      enonce: 'Ce sont des personnes, de sexe masculin.',
      reponses: ['مُعَلِّمُونَ', 'معلمون'],
      tolerance: 'consonnes',
      indice: 'Pluriel masculin sain.',
      explication: 'مُعَلِّمُونَ : on ajoute ـُونَ à la fin.',
    },
    {
      id: 'plu-7',
      lecon: 'pluriel',
      type: 'trou',
      consigne: 'Complète : « Les maisons sont grandes. »',
      enonce: 'الْبُيُوتُ ___',
      reponses: ['كَبِيرَةٌ', 'كبيرة'],
      tolerance: 'consonnes',
      indice: 'Des maisons ne sont pas des personnes.',
      explication:
        'الْبُيُوتُ كَبِيرَةٌ. L’adjectif est au féminin singulier, parce qu’il s’accorde ' +
        'avec un pluriel de choses.',
    },
    {
      id: 'plu-8',
      lecon: 'pluriel',
      type: 'ordre',
      consigne: 'Remets les mots : « Les livres sont nouveaux. »',
      enonce: 'Phrase nominale, donc pas de verbe.',
      segments: ['الْكُتُبُ', 'جَدِيدَةٌ'],
      tolerance: 'consonnes',
      explication: 'الْكُتُبُ جَدِيدَةٌ, avec l’adjectif au féminin singulier.',
    },
    {
      id: 'plu-9',
      lecon: 'pluriel',
      type: 'qcm',
      consigne: 'Par quoi un dictionnaire range-t-il كُتُب ?',
      enonce: 'Celle qui t’évitera de chercher pendant dix minutes.',
      options: ['Par la lettre ك seule', 'Par les trois consonnes ك-ت-ب', 'Par le pluriel lui-même'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Par la racine : les trois consonnes, dans l’ordre. كِتَاب, كُتُب, مَكْتَب et ' +
        'كَاتِب sont tous rangés ensemble.',
    },
  ],

  aVoixHaute: [
    { ar: 'كُتُب', translit: 'kutub', fr: 'des livres' },
    { ar: 'أَقْلَام', translit: 'aqlām', fr: 'des stylos' },
    { ar: 'بُيُوت', translit: 'buyūt', fr: 'des maisons' },
    { ar: 'رِجَال', translit: 'rijāl', fr: 'des hommes' },
    { ar: 'الْكُتُبُ جَدِيدَةٌ', translit: 'al-kutubu jadīdatun', fr: 'Les livres sont nouveaux.' },
    { ar: 'الْبُيُوتُ كَبِيرَةٌ', translit: 'al-buyūtu kabīratun', fr: 'Les maisons sont grandes.' },
    { ar: 'مُعَلِّمُونَ', translit: 'muʿallimūna', fr: 'des enseignants' },
  ],

  ateliers: [
    'Prends dix mots déjà connus et cherche leur pluriel : combien sont brisés ?',
    'Écris trois phrases sur des objets au pluriel, en accordant au féminin singulier.',
    'Classe cinq pluriels brisés par schéma : أَفْعَال, فُعُول, فُعُل.',
  ],
};
