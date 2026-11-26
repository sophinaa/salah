import { REVIEW } from './review.js';

/**
 * Beginner introductions to the four Sunni schools.
 * Order is the traditional chronological order of the founding imams.
 */
export const MADHHABS = [
  {
    id: 'hanafi',
    name: 'Hanafi',
    arabic: 'الحنفي',
    summary: 'Founded upon the teachings and legal methodology of Imam Abu Hanifah.',
    imam: {
      name: 'Imam Abu Hanifah, al-Nu‘man ibn Thabit',
      dates: 'd. 150 AH / 767 CE',
      place: 'Kufa, Iraq',
      about:
        'Imam Abu Hanifah taught in Kufa, a major centre of learning where many Companions of the Prophet ﷺ had settled. His students — especially Abu Yusuf and Muhammad al-Shaybani — recorded and organised his teaching, and the school was developed further by generations of scholars after them.',
    },
    regions:
      'Widely followed in Turkey, the Balkans, Central Asia, Afghanistan, Pakistan, India and Bangladesh, and in parts of the Levant and Iraq. It is also common among Muslim communities in Europe and North America with roots in these regions.',
    approach:
      'Builds on the Qur’an, the Sunnah and the consensus of scholars, and is known for its carefully developed use of reasoning — including analogy (qiyas) and juristic preference (istihsan) — to apply the sources consistently to new situations.',
    sources: ['hanafi-nur', 'hanafi-hidayah'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'maliki',
    name: 'Maliki',
    arabic: 'المالكي',
    summary:
      'Founded upon the teachings of Imam Malik and the established practice of the people of Madinah.',
    imam: {
      name: 'Imam Malik ibn Anas',
      dates: 'd. 179 AH / 795 CE',
      place: 'Madinah',
      about:
        'Imam Malik spent his life in Madinah, the city of the Prophet ﷺ. His book al-Muwatta’ is one of the earliest surviving compilations of hadith and law. His students carried his teaching across North Africa and al-Andalus.',
    },
    regions:
      'Widely followed in North Africa (Morocco, Algeria, Tunisia, Libya), West Africa, Mauritania and Sudan, and in parts of Egypt and the Gulf.',
    approach:
      'Alongside the Qur’an, Sunnah, consensus and analogy, the school gives particular weight to the established practice (‘amal) of the people of Madinah, seen as a living transmission of the Prophet’s ﷺ example, and considers public benefit (maslahah).',
    sources: ['maliki-risalah', 'maliki-muwatta'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'shafii',
    name: 'Shafi‘i',
    arabic: 'الشافعي',
    summary: 'Founded upon the teachings and legal methodology of Imam al-Shafi‘i.',
    imam: {
      name: 'Imam Muhammad ibn Idris al-Shafi‘i',
      dates: 'd. 204 AH / 820 CE',
      place: 'Makkah, Baghdad and Egypt',
      about:
        'Imam al-Shafi‘i studied with Imam Malik in Madinah and with scholars of the Hanafi tradition in Iraq, before settling in Egypt. His work al-Risalah is one of the earliest books setting out the principles of jurisprudence (usul al-fiqh).',
    },
    regions:
      'Widely followed in Egypt, East Africa, Yemen, Kurdish regions, parts of the Levant, Sri Lanka, coastal South India, and Southeast Asia including Indonesia, Malaysia and Brunei.',
    approach:
      'Known for setting out a systematic method for how the Qur’an, Sunnah, consensus and analogy relate to one another, with careful attention to the authenticity and wording of hadith.',
    sources: ['shafii-minhaj', 'shafii-umdah'],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'hanbali',
    name: 'Hanbali',
    arabic: 'الحنبلي',
    summary: 'Founded upon the teachings and legal methodology of Imam Ahmad ibn Hanbal.',
    imam: {
      name: 'Imam Ahmad ibn Hanbal',
      dates: 'd. 241 AH / 855 CE',
      place: 'Baghdad',
      about:
        'Imam Ahmad was a student of Imam al-Shafi‘i and one of the great hadith scholars of his time; his Musnad is a vast collection of hadith. His legal answers were gathered by his students and organised into a school by later scholars.',
    },
    regions:
      'Widely followed in Saudi Arabia and Qatar and present in other parts of the Gulf. Historically it also had strong communities in Iraq and the Levant.',
    approach:
      'Gives strong priority to the texts of the Qur’an and Sunnah and to the statements of the Companions, and uses analogy more sparingly, when no clear text is found.',
    sources: ['hanbali-zad', 'hanbali-umdah'],
    reviewStatus: REVIEW.AWAITING,
  },
];

export const MADHHAB_BY_ID = Object.fromEntries(MADHHABS.map((m) => [m.id, m]));

export const SHARED_REMINDER =
  'Followers of all four schools are Sunni Muslims. The schools share the same foundations of belief and worship, and their scholars have long studied, cited and respected one another.';
