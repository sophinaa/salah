/**
 * Source registry. Every step, comparison topic and recitation refers to these
 * ids. Chapter / page locators are deliberately left empty until a reviewer
 * supplies the exact reference from a specific edition — we do not guess them.
 */
export const SOURCES = {
  // ── Hanafi ───────────────────────────────────────────────
  'hanafi-nur': {
    school: 'hanafi',
    title: 'Nur al-Idah and its commentary Maraqi al-Falah',
    author: 'Hasan al-Shurunbulali',
    kind: 'Classical manual',
    note: 'A widely taught introductory Hanafi manual on purification and prayer.',
  },
  'hanafi-hidayah': {
    school: 'hanafi',
    title: 'al-Hidayah',
    author: 'Burhan al-Din al-Marghinani',
    kind: 'Classical manual',
    note: 'A foundational intermediate Hanafi text, with extensive commentaries.',
  },
  'hanafi-radd': {
    school: 'hanafi',
    title: 'Radd al-Muhtar',
    author: 'Ibn ‘Abidin',
    kind: 'Classical reference work',
    note: 'A major late reference for the relied-upon positions of the school.',
  },

  // ── Maliki ───────────────────────────────────────────────
  'maliki-risalah': {
    school: 'maliki',
    title: 'al-Risalah',
    author: 'Ibn Abi Zayd al-Qayrawani',
    kind: 'Classical manual',
    note: 'One of the most widely taught Maliki texts for beginners.',
  },
  'maliki-khalil': {
    school: 'maliki',
    title: 'al-Mukhtasar',
    author: 'Khalil ibn Ishaq al-Jundi',
    kind: 'Classical manual',
    note: 'A concise statement of the well-known (mashhur) positions of the school.',
  },
  'maliki-muwatta': {
    school: 'maliki',
    title: 'al-Muwatta’',
    author: 'Imam Malik ibn Anas',
    kind: 'Hadith and legal compilation',
    note: 'Imam Malik’s own compilation of hadith, reports and Madinan practice.',
  },

  // ── Shafi‘i ──────────────────────────────────────────────
  'shafii-minhaj': {
    school: 'shafii',
    title: 'Minhaj al-Talibin',
    author: 'Imam al-Nawawi',
    kind: 'Classical manual',
    note: 'A core text for the relied-upon positions of the later Shafi‘i school.',
  },
  'shafii-umdah': {
    school: 'shafii',
    title: '‘Umdat al-Salik',
    author: 'Ibn al-Naqib al-Misri',
    kind: 'Classical manual',
    note: 'A concise Shafi‘i manual, widely available in English translation.',
  },
  'shafii-majmu': {
    school: 'shafii',
    title: 'al-Majmu‘ Sharh al-Muhadhdhab',
    author: 'Imam al-Nawawi',
    kind: 'Classical reference work',
    note: 'A detailed reference that also records the positions of other schools.',
  },

  // ── Hanbali ──────────────────────────────────────────────
  'hanbali-zad': {
    school: 'hanbali',
    title: 'Zad al-Mustaqni‘',
    author: 'Sharaf al-Din al-Hajjawi',
    kind: 'Classical manual',
    note: 'A concise and widely taught Hanbali manual.',
  },
  'hanbali-rawd': {
    school: 'hanbali',
    title: 'al-Rawd al-Murbi‘',
    author: 'Mansur al-Buhuti',
    kind: 'Classical commentary',
    note: 'The standard commentary on Zad al-Mustaqni‘.',
  },
  'hanbali-umdah': {
    school: 'hanbali',
    title: '‘Umdat al-Fiqh',
    author: 'Ibn Qudamah al-Maqdisi',
    kind: 'Classical manual',
    note: 'An introductory Hanbali manual.',
  },

  // ── Shared primary sources ───────────────────────────────
  quran: {
    school: 'shared',
    title: 'The Qur’an',
    author: '',
    kind: 'Primary source',
    note: 'Arabic text shown in the Hafs ‘an ‘Asim reading.',
  },
  'hadith-bukhari': {
    school: 'shared',
    title: 'Sahih al-Bukhari',
    author: 'Imam al-Bukhari',
    kind: 'Hadith collection',
    note: 'Hadith numbers follow the commonly used numbering.',
  },
  'hadith-muslim': {
    school: 'shared',
    title: 'Sahih Muslim',
    author: 'Imam Muslim',
    kind: 'Hadith collection',
    note: 'Hadith numbers follow the commonly used numbering.',
  },
  'hadith-abudawud': {
    school: 'shared',
    title: 'Sunan Abi Dawud',
    author: 'Imam Abu Dawud',
    kind: 'Hadith collection',
    note: '',
  },
  'hadith-tirmidhi': {
    school: 'shared',
    title: 'Jami‘ al-Tirmidhi',
    author: 'Imam al-Tirmidhi',
    kind: 'Hadith collection',
    note: '',
  },
};

export const LOCATOR_PENDING = 'Chapter and page reference awaiting scholarly review';
