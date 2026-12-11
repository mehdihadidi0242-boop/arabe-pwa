/**
 * Lecon « Le duel » — une forme pour exactement deux.
 *
 * La lecon sur les pronoms la promettait explicitement : « l'arabe a aussi
 * un duel, il existe, il est regulier, et il viendra ». Une promesse faite
 * dans le contenu est une dette comme une autre.
 *
 * Elle est courte a dessein. Le duel est l'un des rares points de grammaire
 * arabe entierement reguliers : deux terminaisons, aucune exception a
 * apprendre. Le dire vite est plus honnete que de l'etirer.
 */

import type { Lecon } from './types';

export const duel: Lecon = {
  id: 'duel',
  ordre: 15,
  niveau: 'A2',
  chapitre: 'nombre',
  titre: 'Le duel',
  titreAr: 'المُثَنَّى',
  resume: 'Une forme réservée à exactement deux — régulière, sans aucune exception.',

  sections: [
    {
      type: 'texte',
      contenu:
        'Le français n’a que deux nombres : un, ou plusieurs. L’arabe en a trois. Entre ' +
        'le singulier et le pluriel, il réserve une forme à **exactement deux**.',
    },
    {
      type: 'texte',
      contenu:
        'Bonne nouvelle après le pluriel brisé : le duel est entièrement régulier. Deux ' +
        'terminaisons, aucune exception, et il marche sur n’importe quel nom.',
    },
    {
      type: 'tableau',
      entetes: ['Cas', 'Terminaison', 'Exemple'],
      lignes: [
        ['Nominatif', 'ـَانِ', 'كِتَابَانِ (deux livres)'],
        ['Accusatif et génitif', 'ـَيْنِ', 'كِتَابَيْنِ'],
      ],
    },
    {
      type: 'regle',
      contenu:
        'Sujet → **ـَانِ**. Complément, ou après une préposition → **ـَيْنِ**. C’est ' +
        'toute la leçon.',
    },
    {
      type: 'exemples',
      items: [
        { ar: 'كِتَابَانِ', translit: 'kitābāni', fr: 'deux livres' },
        { ar: 'وَلَدَانِ', translit: 'waladāni', fr: 'deux garçons' },
        {
          ar: 'قَرَأْتُ كِتَابَيْنِ',
          translit: 'qaraʾtu kitābayni',
          fr: 'J’ai lu deux livres.',
          note: 'Complément du verbe, donc ـَيْنِ.',
        },
        {
          ar: 'فِي بَيْتَيْنِ',
          translit: 'fī baytayni',
          fr: 'dans deux maisons',
          note: 'Après une préposition, donc ـَيْنِ également.',
        },
      ],
    },
    { type: 'titre', contenu: 'Avec un mot féminin' },
    {
      type: 'texte',
      contenu:
        'Le ة d’un mot féminin se transforme en ت avant la terminaison. C’est la seule ' +
        'petite manipulation à retenir.',
    },
    {
      type: 'tableau',
      entetes: ['Singulier', 'Duel', 'Français'],
      lignes: [
        ['مَدْرَسَة', 'مَدْرَسَتَانِ', 'deux écoles'],
        ['طَالِبَة', 'طَالِبَتَانِ', 'deux étudiantes'],
        ['سَيَّارَة', 'سَيَّارَتَانِ', 'deux voitures'],
      ],
    },
    { type: 'titre', contenu: 'Ce qu’on n’a pas besoin de dire' },
    {
      type: 'texte',
      contenu:
        'Puisque la forme dit déjà « deux », on **n’ajoute pas** le mot اثْنَان. Dire ' +
        'كِتَابَانِ اثْنَانِ serait aussi redondant que « deux livres deux » en français.',
    },
    {
      type: 'piege',
      contenu:
        'Un pluriel arabe commence à **trois**. Pour deux objets, le pluriel est ' +
        'incorrect : كُتُب veut dire trois livres ou plus, jamais deux.',
    },
    { type: 'titre', contenu: 'Les pronoms du duel' },
    {
      type: 'texte',
      contenu:
        'Ils existent aussi, et la leçon sur les pronoms les avait laissés de côté. Les ' +
        'voici, pour fermer la parenthèse.',
    },
    {
      type: 'tableau',
      entetes: ['Arabe', 'Transcription', 'Français'],
      lignes: [
        ['أَنْتُمَا', 'antumā', 'vous deux'],
        ['هُمَا', 'humā', 'eux deux, elles deux'],
      ],
    },
    {
      type: 'texte',
      contenu:
        'À l’oral, beaucoup de dialectes ont perdu le duel et emploient le pluriel. ' +
        'Il reste vivant à l’écrit et dans l’arabe standard, et le Coran s’en sert ' +
        'constamment.',
    },
  ],

  exercices: [
    {
      id: 'duel-1',
      lecon: 'duel',
      type: 'qcm',
      consigne: 'À partir de combien l’arabe emploie-t-il le pluriel ?',
      enonce: 'Le duel occupe la place d’avant.',
      options: ['À partir de deux', 'À partir de trois'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'À partir de trois. Pour exactement deux, on emploie le duel : كُتُب ne veut ' +
        'jamais dire deux livres.',
    },
    {
      id: 'duel-2',
      lecon: 'duel',
      type: 'qcm',
      consigne: 'Quelle terminaison prend un duel sujet ?',
      enonce: 'كِتَاب → ?',
      options: ['ـَيْنِ', 'ـَانِ', 'ـُونَ'],
      bonne: 1,
      tolerance: 'stricte',
      explication: 'ـَانِ au nominatif : كِتَابَانِ. ـَيْنِ sert pour les autres cas.',
    },
    {
      id: 'duel-3',
      lecon: 'duel',
      type: 'qcm',
      consigne: 'Que devient le ة d’un mot féminin au duel ?',
      enonce: 'مَدْرَسَة → ?',
      options: ['Il disparaît', 'Il devient ت', 'Il reste tel quel'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'Il devient ت : مَدْرَسَتَانِ.',
    },
    {
      id: 'duel-4',
      lecon: 'duel',
      type: 'qcm',
      consigne: 'Faut-il ajouter اثْنَان après un duel ?',
      enonce: 'كِتَابَانِ',
      options: ['Oui, pour préciser', 'Non, la forme le dit déjà'],
      bonne: 1,
      tolerance: 'souple',
      explication:
        'Non : ce serait aussi redondant que « deux livres deux ». La terminaison ' +
        'porte déjà le sens.',
    },
    {
      id: 'duel-5',
      lecon: 'duel',
      type: 'saisie',
      consigne: 'Écris « deux garçons » au nominatif.',
      enonce: 'وَلَد → ?',
      reponses: ['وَلَدَانِ', 'ولدان'],
      tolerance: 'consonnes',
      indice: 'Terminaison du sujet.',
      explication: 'وَلَدَانِ (waladāni).',
    },
    {
      id: 'duel-6',
      lecon: 'duel',
      type: 'saisie',
      consigne: 'Écris « deux écoles ».',
      enonce: 'مَدْرَسَة → ?',
      reponses: ['مَدْرَسَتَانِ', 'مدرستان'],
      tolerance: 'consonnes',
      indice: 'Le ة se transforme avant la terminaison.',
      explication: 'مَدْرَسَتَانِ : le ة devient ت, puis ـَانِ s’ajoute.',
    },
    {
      id: 'duel-7',
      lecon: 'duel',
      type: 'trou',
      consigne: 'Complète : « J’ai lu deux livres. »',
      enonce: 'قَرَأْتُ ___',
      reponses: ['كِتَابَيْنِ', 'كتابين'],
      tolerance: 'consonnes',
      indice: 'C’est un complément, pas un sujet.',
      explication: 'قَرَأْتُ كِتَابَيْنِ. Complément du verbe, donc ـَيْنِ.',
    },
    {
      id: 'duel-8',
      lecon: 'duel',
      type: 'ordre',
      consigne: 'Remets les mots : « dans deux maisons ».',
      enonce: 'La préposition vient en premier.',
      segments: ['فِي', 'بَيْتَيْنِ'],
      tolerance: 'consonnes',
      explication: 'فِي بَيْتَيْنِ. Après une préposition, le duel prend ـَيْنِ.',
    },
    {
      id: 'duel-9',
      lecon: 'duel',
      type: 'qcm',
      consigne: 'Que veut dire هُمَا ?',
      enonce: 'هُمَا',
      options: ['ils (trois ou plus)', 'eux deux', 'vous deux'],
      bonne: 1,
      tolerance: 'souple',
      explication: 'هُمَا désigne exactement deux personnes. « Vous deux » se dit أَنْتُمَا.',
    },
  ],

  aVoixHaute: [
    { ar: 'كِتَابَانِ', translit: 'kitābāni', fr: 'deux livres' },
    { ar: 'وَلَدَانِ', translit: 'waladāni', fr: 'deux garçons' },
    { ar: 'مَدْرَسَتَانِ', translit: 'madrasatāni', fr: 'deux écoles' },
    { ar: 'قَرَأْتُ كِتَابَيْنِ', translit: 'qaraʾtu kitābayni', fr: 'J’ai lu deux livres.' },
    { ar: 'فِي بَيْتَيْنِ', translit: 'fī baytayni', fr: 'dans deux maisons' },
    { ar: 'هُمَا', translit: 'humā', fr: 'eux deux' },
  ],

  ateliers: [
    'Mets cinq noms que tu connais au duel, au nominatif puis à l’accusatif.',
    'Écris deux phrases avec un duel sujet, et deux avec un duel complément.',
    'Repère un duel dans une sourate que tu connais par cœur.',
  ],
};
