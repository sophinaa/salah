/**
 * Source registry.
 *
 * `use` says how a source is used on the site:
 *  - 'checked': the site's content was actually checked against this book
 *    (currently only Abu Zahra, for the Imam profiles and legal methodology).
 *  - 'planned': a recognised manual that rulings are still waiting to be checked
 *    against. Until that happens it is NEVER shown as the source of a ruling.
 *    It appears only on the Sources page, in the list of manuals awaiting verification.
 */
export const SOURCES = {
  // ── Background: the Imams and their methods ─────────────
  'abu-zahra': {
    school: 'background',
    use: 'checked',
    title: 'The Four Imams: The Lives and Teaching of Their Founders',
    author: 'Muhammad Abu Zahra',
    translator: 'Aisha Bewley',
    editors: 'Abdalhaqq Bewley and Muhammad Isa Waley',
    edition: 'Dar Al-Taqwa, London, 1999',
    kind: 'Biography and legal methodology',
    usedFor: 'The four Imam profiles and the explanations of each school’s legal methodology.',
    notUsedFor: 'Step-by-step prayer instructions or school rulings. It is a study of the Imams’ lives and legal methods, not a prayer manual.',
    note: 'A study of the lives of the four Imams, the history of their schools, and the legal principles each one used.',
    locatorNote: 'References give the book’s part and section heading, and the page that section begins on, as printed in the book’s table of contents. The copy we used does not show page numbers inside the text, so exact pages for single sentences are not given.',
    checkedOn: '2026-11-27',
  },

  // ── Hanafi ───────────────────────────────────────────────
  'hanafi-nur': {
    school: 'hanafi',
    use: 'planned',
    title: 'Nur al-Idah and its commentary Maraqi al-Falah',
    author: 'Hasan al-Shurunbulali',
    kind: 'Classical manual',
    note: 'A widely taught introductory Hanafi manual on purification and prayer.',
  },
  'hanafi-hidayah': {
    school: 'hanafi',
    use: 'planned',
    title: 'al-Hidayah',
    author: 'Burhan al-Din al-Marghinani',
    kind: 'Classical manual',
    note: 'A foundational intermediate Hanafi text, with extensive commentaries.',
  },
  'hanafi-radd': {
    school: 'hanafi',
    use: 'planned',
    title: 'Radd al-Muhtar',
    author: 'Ibn ‘Abidin',
    kind: 'Classical reference work',
    note: 'A major late reference for the relied-upon positions of the school.',
  },

  // ── Maliki ───────────────────────────────────────────────
  'maliki-risalah': {
    school: 'maliki',
    use: 'planned',
    title: 'al-Risalah',
    author: 'Ibn Abi Zayd al-Qayrawani',
    kind: 'Classical manual',
    note: 'One of the most widely taught Maliki texts for beginners.',
  },
  'maliki-khalil': {
    school: 'maliki',
    use: 'planned',
    title: 'al-Mukhtasar',
    author: 'Khalil ibn Ishaq al-Jundi',
    kind: 'Classical manual',
    note: 'A concise statement of the well-known (mashhur) positions of the school.',
  },
  'maliki-muwatta': {
    school: 'maliki',
    use: 'planned',
    title: 'al-Muwatta’',
    author: 'Imam Malik ibn Anas',
    kind: 'Hadith and legal compilation',
    note: 'Imam Malik’s own compilation of hadith, reports and Madinan practice.',
  },

  // ── Shafi‘i ──────────────────────────────────────────────
  'shafii-minhaj': {
    school: 'shafii',
    use: 'planned',
    title: 'Minhaj al-Talibin',
    author: 'Imam al-Nawawi',
    kind: 'Classical manual',
    note: 'A core text for the relied-upon positions of the later Shafi‘i school.',
  },
  'shafii-umdah': {
    school: 'shafii',
    use: 'planned',
    title: '‘Umdat al-Salik',
    author: 'Ibn al-Naqib al-Misri',
    kind: 'Classical manual',
    note: 'A concise Shafi‘i manual, widely available in English translation.',
  },
  'shafii-majmu': {
    school: 'shafii',
    use: 'planned',
    title: 'al-Majmu‘ Sharh al-Muhadhdhab',
    author: 'Imam al-Nawawi',
    kind: 'Classical reference work',
    note: 'A detailed reference that also records the positions of other schools.',
  },

  // ── Hanbali ──────────────────────────────────────────────
  'hanbali-zad': {
    school: 'hanbali',
    use: 'planned',
    title: 'Zad al-Mustaqni‘',
    author: 'Sharaf al-Din al-Hajjawi',
    kind: 'Classical manual',
    note: 'A concise and widely taught Hanbali manual.',
  },
  'hanbali-rawd': {
    school: 'hanbali',
    use: 'planned',
    title: 'al-Rawd al-Murbi‘',
    author: 'Mansur al-Buhuti',
    kind: 'Classical commentary',
    note: 'The standard commentary on Zad al-Mustaqni‘.',
  },
  'hanbali-umdah': {
    school: 'hanbali',
    use: 'planned',
    title: '‘Umdat al-Fiqh',
    author: 'Ibn Qudamah al-Maqdisi',
    kind: 'Classical manual',
    note: 'An introductory Hanbali manual.',
  },

  // ── Shared primary sources ───────────────────────────────
  quran: {
    school: 'shared',
    use: 'planned',
    title: 'The Qur’an',
    author: '',
    kind: 'Primary source',
    note: 'Arabic text shown in the Hafs ‘an ‘Asim reading.',
  },
  'hadith-bukhari': {
    school: 'shared',
    use: 'planned',
    title: 'Sahih al-Bukhari',
    author: 'Imam al-Bukhari',
    kind: 'Hadith collection',
    note: 'Hadith numbers follow the commonly used numbering.',
  },
  'hadith-muslim': {
    school: 'shared',
    use: 'planned',
    title: 'Sahih Muslim',
    author: 'Imam Muslim',
    kind: 'Hadith collection',
    note: 'Hadith numbers follow the commonly used numbering.',
  },
  'hadith-abudawud': {
    school: 'shared',
    use: 'planned',
    title: 'Sunan Abi Dawud',
    author: 'Imam Abu Dawud',
    kind: 'Hadith collection',
    note: '',
  },
  'hadith-tirmidhi': {
    school: 'shared',
    use: 'planned',
    title: 'Jami‘ al-Tirmidhi',
    author: 'Imam al-Tirmidhi',
    kind: 'Hadith collection',
    note: '',
  },
};

export const CHECKED_SOURCES = Object.keys(SOURCES).filter((id) => SOURCES[id].use === 'checked');

