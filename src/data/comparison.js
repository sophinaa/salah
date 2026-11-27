import { REVIEW } from './review.js';

/**
 * Comparison topics. `practices[madhhab]` is null when the specific practice
 * must not be shown until it has been checked by a qualified teacher.
 */
export const COMPARISON_CATEGORIES = [
  { id: 'standing', label: 'Standing and movement' },
  { id: 'recitation', label: 'Recitation' },
  { id: 'special', label: 'Qunut and Witr' },
  { id: 'sitting', label: 'Sitting and tashahhud' },
];

export const COMPARISON_TOPICS = [
  {
    id: 'hands',
    category: 'standing',
    title: 'Position of the hands while standing',
    practices: {
      hanafi: 'Commonly folded below the navel.',
      maliki: 'Leaving the hands resting by the sides is the well-known practice; folding them is also recognised.',
      shafii: 'Folded above the navel and below the chest.',
      hanbali: 'Folded, with recognised reports concerning their exact placement.',
    },
    poses: { hanafi: 'folded-low', maliki: 'sides', shafii: 'folded-mid', hanbali: 'folded-low' },
    checkAgainst: ['hanafi-nur', 'maliki-risalah', 'maliki-khalil', 'shafii-minhaj', 'hanbali-zad'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'raising',
    category: 'standing',
    title: 'Raising the hands',
    practices: {
      hanafi: 'At the opening takbir.',
      maliki: 'The opening takbir is the well-known position, with further detail within the school.',
      shafii: 'At the opening takbir, before ruku‘, after rising from ruku‘ and when standing after the first tashahhud.',
      hanbali: 'Similar to the Shafi‘i practice.',
    },
    checkAgainst: ['hanafi-hidayah', 'maliki-khalil', 'shafii-minhaj', 'hanbali-zad'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'ameen',
    category: 'recitation',
    title: 'Saying “Ameen”',
    practices: {
      hanafi: 'Quietly.',
      maliki: 'Generally quietly.',
      shafii: 'Aloud in prayers where the imam recites aloud.',
      hanbali: 'Aloud in prayers where the imam recites aloud.',
    },
    checkAgainst: ['hanafi-hidayah', 'maliki-risalah', 'shafii-minhaj', 'hanbali-zad'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'basmalah',
    category: 'recitation',
    title: 'Reciting the basmalah before al-Fatihah',
    practices: {
      hanafi: 'Recited quietly.',
      maliki: 'Commonly not recited as part of the obligatory recitation.',
      shafii: 'Recited and said aloud in audible prayers.',
      hanbali: 'Recited quietly.',
    },
    checkAgainst: ['hanafi-nur', 'maliki-risalah', 'shafii-majmu', 'hanbali-zad'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'qunut',
    category: 'special',
    title: 'Qunut in Fajr',
    practices: {
      hanafi: 'Not performed as a regular part of Fajr.',
      maliki: 'Recommended in Fajr, commonly before ruku‘.',
      shafii: 'Recommended after rising from ruku‘ in the second rak‘ah.',
      hanbali: 'Not regularly performed in Fajr, except in particular circumstances such as a communal calamity.',
    },
    checkAgainst: ['hanafi-hidayah', 'maliki-risalah', 'shafii-minhaj', 'hanbali-zad'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'witr',
    category: 'special',
    title: 'Witr',
    practices: {
      hanafi: 'Three connected rak‘ahs, with qunut before ruku‘ in the third rak‘ah.',
      maliki: 'Commonly two rak‘ahs followed by salam, then one separate rak‘ah.',
      shafii: 'An odd number of rak‘ahs, with several valid formats.',
      hanbali: 'An odd number of rak‘ahs, with several valid formats.',
    },
    checkAgainst: ['hanafi-hidayah', 'maliki-risalah', 'shafii-minhaj', 'hanbali-zad'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'finger',
    category: 'sitting',
    title: 'Index finger during tashahhud',
    intro:
      'All four schools recognise pointing with the index finger during the tashahhud. They differ over exactly when it is raised, whether it is moved, and how the rest of the hand is positioned.',
    practices: { hanafi: null, maliki: null, shafii: null, hanbali: null },
    withheldMessage:
      'The specific practice of each school will be shown here once it has been checked by a qualified teacher from that madhhab.',
    checkAgainst: ['hanafi-radd', 'maliki-khalil', 'shafii-minhaj', 'hanbali-rawd'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'sitting',
    category: 'sitting',
    title: 'Sitting positions',
    intro:
      'There are two main ways of sitting. In iftirash you sit on your left foot with your right foot upright. In tawarruk you sit on your left hip, with your left foot coming out beneath your right shin and your right foot upright.',
    practices: {
      hanafi: 'Iftirash in both the first and final tashahhud.',
      maliki: 'Tawarruk in every sitting of the prayer.',
      shafii: 'Iftirash in the first tashahhud; tawarruk in the final tashahhud.',
      hanbali: 'Iftirash in the first tashahhud; tawarruk in the final tashahhud of a prayer with two tashahhuds. In a two-rak‘ah prayer, iftirash.',
    },
    sittingDiagram: {
      hanafi: { first: 'iftirash', final: 'iftirash' },
      maliki: { first: 'tawarruk', final: 'tawarruk' },
      shafii: { first: 'iftirash', final: 'tawarruk' },
      hanbali: { first: 'iftirash', final: 'tawarruk' },
    },
    footnote:
      'These describe the general practice. Some schools describe differences for women; these are awaiting scholarly review.',
    checkAgainst: ['hanafi-nur', 'maliki-risalah', 'shafii-minhaj', 'hanbali-zad'],
    reviewStatus: REVIEW.AWAITING,
  },
];

export const COMPARISON_NOTE =
  'These differences generally do not invalidate the prayer. They represent recognised interpretations of the Islamic sources.';
