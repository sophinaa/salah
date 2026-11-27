import { REVIEW } from './review.js';

/**
 * Beginner introductions to the four Sunni schools.
 * Order is the traditional chronological order of the founding imams.
 *
 * The Imam profiles and legal methodology live in data/imams.js, which was checked
 * against Abu Zahra's The Four Imams.
 * `regions` is our own general information. It is NOT from that book and has not been
 * checked against a source, so it is shown as "Awaiting source verification".
 */
export const MADHHABS = [
  {
    id: 'hanafi',
    name: 'Hanafi',
    arabic: 'الحنفي',
    summary: 'Founded upon the teachings and legal methodology of Imam Abu Hanifah.',
    regions:
      'Widely followed in Turkey, the Balkans, Central Asia, Afghanistan, Pakistan, India and Bangladesh, and in parts of the Levant and Iraq. It is also common among Muslim communities in Europe and North America with roots in these regions.',
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'maliki',
    name: 'Maliki',
    arabic: 'المالكي',
    summary:
      'Founded upon the teachings of Imam Malik and the established practice of the people of Madinah.',
    regions:
      'Widely followed in North Africa (Morocco, Algeria, Tunisia, Libya), West Africa, Mauritania and Sudan, and in parts of Egypt and the Gulf.',
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'shafii',
    name: 'Shafi‘i',
    arabic: 'الشافعي',
    summary: 'Founded upon the teachings and legal methodology of Imam al-Shafi‘i.',
    regions:
      'Widely followed in Egypt, East Africa, Yemen, Kurdish regions, parts of the Levant, Sri Lanka, coastal South India, and Southeast Asia including Indonesia, Malaysia and Brunei.',
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'hanbali',
    name: 'Hanbali',
    arabic: 'الحنبلي',
    summary: 'Founded upon the teachings and legal methodology of Imam Ahmad ibn Hanbal.',
    regions:
      'Widely followed in Saudi Arabia and Qatar and present in other parts of the Gulf. Historically it also had strong communities in Iraq and the Levant.',
    reviewStatus: REVIEW.AWAITING,
  },
];

export const MADHHAB_BY_ID = Object.fromEntries(MADHHABS.map((m) => [m.id, m]));

export const SHARED_REMINDER =
  'Followers of all four schools are Sunni Muslims. The schools share the same foundations of belief and worship, and their scholars have long studied, cited and respected one another.';
