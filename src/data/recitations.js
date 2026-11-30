import { REVIEW } from './review.js';

/**
 * Recitations used in the prayer guide and the "Learn the Recitations" page.
 *
 * - `lines`: one entry per verse or phrase: Arabic (ar), transliteration (tr), meaning (en).
 * - `audio`: path to a verified slow recording, or null. No audio is shipped yet:
 *   recordings should be made by a qualified reciter and checked before being added.
 *   Synthesised speech is intentionally NOT used for Qur’an or adhkar.
 * - `quranRef`: which surah/verse a Qur’an passage is (identification only).
 * - `checkAgainst`: hadith collections or manuals the wording still has to be checked
 *   against. Not shown as sources. Add `verifiedSources` once actually checked.
 * - `text` set to null means the wording has not yet been verified and is
 *   intentionally not displayed.
 */
export const RECITATIONS = {
  takbir: {
    title: 'Takbir',
    group: 'Takbir and movement phrases',
    lines: [{ ar: 'اللَّهُ أَكْبَرُ', tr: 'Allahu akbar', en: 'Allah is the Greatest.' }],
    checkAgainst: [{ source: 'hadith-bukhari' }, { source: 'hadith-muslim' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'istiftah-subhanaka': {
    title: 'Opening supplication: Subhanaka',
    group: 'Opening supplications',
    lines: [
      {
        ar: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَىٰ جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ',
        tr: 'Subhanaka Allahumma wa bihamdik, wa tabaraka-smuk, wa ta‘ala jadduk, wa la ilaha ghayruk',
        en: 'Glory be to You, O Allah, and praise. Blessed is Your name, exalted is Your majesty, and there is no god but You.',
      },
    ],
    note: 'The opening supplication used in the Hanafi and Hanbali schools.',
    checkAgainst: [{ source: 'hadith-abudawud' }, { source: 'hadith-tirmidhi' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'istiftah-wajjahtu': {
    title: 'Opening supplication: Wajjahtu',
    group: 'Opening supplications',
    lines: [
      {
        ar: 'وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ',
        tr: 'Wajjahtu wajhiya lilladhi fataras-samawati wal-arda hanifan wa ma ana minal-mushrikin',
        en: 'I have turned my face towards the One who created the heavens and the earth, inclining to the truth, and I am not of those who associate partners with Him.',
      },
      {
        ar: 'إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ',
        tr: 'Inna salati wa nusuki wa mahyaya wa mamati lillahi Rabbil-‘alamin',
        en: 'Indeed my prayer, my worship, my living and my dying are for Allah, Lord of all the worlds.',
      },
      {
        ar: 'لَا شَرِيكَ لَهُ، وَبِذَٰلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        tr: 'La sharika lah, wa bidhalika umirtu wa ana minal-muslimin',
        en: 'He has no partner. This is what I have been commanded, and I am of those who submit.',
      },
    ],
    note: 'The opening supplication commonly taught in the Shafi‘i school. It is narrated at greater length; this is the portion usually taught to beginners.',
    checkAgainst: [{ source: 'hadith-muslim', locator: 'no. 771' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  taawwudh: {
    title: 'Seeking refuge (Ta‘awwudh)',
    group: 'Before al-Fatihah',
    lines: [
      {
        ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
        tr: 'A‘udhu billahi minash-shaytanir-rajim',
        en: 'I seek refuge with Allah from Satan, the accursed.',
      },
    ],
    quranRef: 'al-Nahl 16:98',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  basmalah: {
    title: 'Basmalah',
    group: 'Before al-Fatihah',
    lines: [
      {
        ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        tr: 'Bismillahir-Rahmanir-Rahim',
        en: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      },
    ],
    note: 'The schools differ over whether the basmalah is a verse of al-Fatihah and whether it is said aloud. See “Compare Prayer”.',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  fatihah: {
    title: 'Al-Fatihah',
    group: 'Al-Fatihah',
    lines: [
      { ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', tr: 'Al-hamdu lillahi Rabbil-‘alamin', en: 'All praise is for Allah, Lord of all the worlds,' },
      { ar: 'الرَّحْمَٰنِ الرَّحِيمِ', tr: 'Ar-Rahmanir-Rahim', en: 'the Entirely Merciful, the Especially Merciful,' },
      { ar: 'مَالِكِ يَوْمِ الدِّينِ', tr: 'Maliki yawmid-din', en: 'Master of the Day of Judgement.' },
      { ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', tr: 'Iyyaka na‘budu wa iyyaka nasta‘in', en: 'You alone we worship, and You alone we ask for help.' },
      { ar: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', tr: 'Ihdinas-siratal-mustaqim', en: 'Guide us to the straight path,' },
      {
        ar: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        tr: 'Siratal-ladhina an‘amta ‘alayhim, ghayril-maghdubi ‘alayhim wa lad-dallin',
        en: 'the path of those You have blessed, not of those who have earned Your anger, nor of those who have gone astray.',
      },
    ],
    note: 'The basmalah is shown separately (see the step before). Text in the Hafs reading; many communities in North and West Africa recite in the Warsh or Qalun readings, which differ slightly in pronunciation.',
    quranRef: 'al-Fatihah 1',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  ameen: {
    title: 'Ameen',
    group: 'Al-Fatihah',
    lines: [{ ar: 'آمِين', tr: 'Amin', en: 'O Allah, answer our prayer.' }],
    checkAgainst: [{ source: 'hadith-bukhari' }, { source: 'hadith-muslim' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  ikhlas: {
    title: 'Surah al-Ikhlas (112)',
    group: 'Short surahs',
    lines: [
      { ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ', tr: 'Qul huwallahu ahad', en: 'Say: He is Allah, the One.' },
      { ar: 'اللَّهُ الصَّمَدُ', tr: 'Allahus-samad', en: 'Allah, the Eternal Refuge.' },
      { ar: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', tr: 'Lam yalid wa lam yulad', en: 'He neither begets nor is born,' },
      { ar: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', tr: 'Wa lam yakul-lahu kufuwan ahad', en: 'and there is none comparable to Him.' },
    ],
    quranRef: 'al-Ikhlas 112',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  kawthar: {
    title: 'Surah al-Kawthar (108)',
    group: 'Short surahs',
    lines: [
      { ar: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', tr: 'Inna a‘taynakal-kawthar', en: 'Indeed, We have granted you al-Kawthar.' },
      { ar: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', tr: 'Fasalli li-Rabbika wanhar', en: 'So pray to your Lord and sacrifice.' },
      { ar: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', tr: 'Inna shani’aka huwal-abtar', en: 'Indeed, it is your enemy who is cut off.' },
    ],
    quranRef: 'al-Kawthar 108',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  asr: {
    title: 'Surah al-‘Asr (103)',
    group: 'Short surahs',
    lines: [
      { ar: 'وَالْعَصْرِ', tr: 'Wal-‘asr', en: 'By time,' },
      { ar: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ', tr: 'Innal-insana lafi khusr', en: 'indeed, mankind is in loss,' },
      {
        ar: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
        tr: 'Illal-ladhina amanu wa ‘amilus-salihati wa tawasaw bil-haqqi wa tawasaw bis-sabr',
        en: 'except those who believe, do righteous deeds, and urge one another to truth and to patience.',
      },
    ],
    quranRef: 'al-‘Asr 103',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  falaq: {
    title: 'Surah al-Falaq (113)',
    group: 'Short surahs',
    lines: [
      { ar: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', tr: 'Qul a‘udhu bi-Rabbil-falaq', en: 'Say: I seek refuge with the Lord of daybreak,' },
      { ar: 'مِن شَرِّ مَا خَلَقَ', tr: 'Min sharri ma khalaq', en: 'from the evil of what He has created,' },
      { ar: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', tr: 'Wa min sharri ghasiqin idha waqab', en: 'from the evil of darkness when it settles,' },
      { ar: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', tr: 'Wa min sharrin-naffathati fil-‘uqad', en: 'from the evil of those who blow on knots,' },
      { ar: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', tr: 'Wa min sharri hasidin idha hasad', en: 'and from the evil of an envier when he envies.' },
    ],
    quranRef: 'al-Falaq 113',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  nas: {
    title: 'Surah al-Nas (114)',
    group: 'Short surahs',
    lines: [
      { ar: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', tr: 'Qul a‘udhu bi-Rabbin-nas', en: 'Say: I seek refuge with the Lord of mankind,' },
      { ar: 'مَلِكِ النَّاسِ', tr: 'Malikin-nas', en: 'the King of mankind,' },
      { ar: 'إِلَٰهِ النَّاسِ', tr: 'Ilahin-nas', en: 'the God of mankind,' },
      { ar: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', tr: 'Min sharril-waswasil-khannas', en: 'from the evil of the retreating whisperer,' },
      { ar: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', tr: 'Alladhi yuwaswisu fi sudurin-nas', en: 'who whispers into the hearts of mankind,' },
      { ar: 'مِنَ الْجِنَّةِ وَالنَّاسِ', tr: 'Minal-jinnati wan-nas', en: 'from among jinn and mankind.' },
    ],
    quranRef: 'al-Nas 114',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  ruku: {
    title: 'In ruku‘',
    group: 'Ruku‘ and sujud',
    lines: [{ ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', tr: 'Subhana Rabbiyal-‘Azim', en: 'Glory be to my Lord, the Magnificent.' }],
    repeat: 'Commonly said three times',
    repeatCount: 3,
    checkAgainst: [{ source: 'hadith-muslim', locator: 'no. 772' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  sami: {
    title: 'Rising from ruku‘',
    group: 'Ruku‘ and sujud',
    lines: [{ ar: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ', tr: 'Sami‘allahu liman hamidah', en: 'Allah hears the one who praises Him.' }],
    checkAgainst: [{ source: 'hadith-bukhari' }, { source: 'hadith-muslim' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'tahmid-lakal': {
    title: 'Praise after rising (Rabbana lakal-hamd)',
    group: 'Ruku‘ and sujud',
    lines: [{ ar: 'رَبَّنَا لَكَ الْحَمْدُ', tr: 'Rabbana lakal-hamd', en: 'Our Lord, to You belongs all praise.' }],
    note: 'Several wordings of this praise are narrated.',
    checkAgainst: [{ source: 'hadith-bukhari' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'tahmid-walakal': {
    title: 'Praise after rising (Rabbana wa lakal-hamd)',
    group: 'Ruku‘ and sujud',
    lines: [{ ar: 'رَبَّنَا وَلَكَ الْحَمْدُ', tr: 'Rabbana wa lakal-hamd', en: 'Our Lord, and to You belongs all praise.' }],
    note: 'Several wordings of this praise are narrated.',
    checkAgainst: [{ source: 'hadith-bukhari' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'tahmid-allahumma': {
    title: 'Praise after rising (Allahumma Rabbana wa lakal-hamd)',
    group: 'Ruku‘ and sujud',
    lines: [
      { ar: 'اللَّهُمَّ رَبَّنَا وَلَكَ الْحَمْدُ', tr: 'Allahumma Rabbana wa lakal-hamd', en: 'O Allah, our Lord, and to You belongs all praise.' },
    ],
    note: 'Several wordings of this praise are narrated.',
    checkAgainst: [{ source: 'hadith-bukhari' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  sujud: {
    title: 'In sujud',
    group: 'Ruku‘ and sujud',
    lines: [{ ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', tr: 'Subhana Rabbiyal-A‘la', en: 'Glory be to my Lord, the Most High.' }],
    repeat: 'Commonly said three times',
    repeatCount: 3,
    checkAgainst: [{ source: 'hadith-muslim', locator: 'no. 772' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'jalsa-short': {
    title: 'Between the prostrations (short)',
    group: 'Ruku‘ and sujud',
    lines: [{ ar: 'رَبِّ اغْفِرْ لِي', tr: 'Rabbighfir li', en: 'My Lord, forgive me.' }],
    checkAgainst: [{ source: 'hadith-abudawud' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'jalsa-long': {
    title: 'Between the prostrations (longer)',
    group: 'Ruku‘ and sujud',
    lines: [
      {
        ar: 'رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي',
        tr: 'Rabbighfir li warhamni wajburni warfa‘ni warzuqni wahdini wa ‘afini',
        en: 'My Lord, forgive me, have mercy on me, mend me, raise me, provide for me, guide me and grant me well-being.',
      },
    ],
    note: 'A combined wording. Which narrations it follows has not yet been checked against the hadith collections, and the exact wording is awaiting review.',
    checkAgainst: [{ source: 'hadith-abudawud' }, { source: 'hadith-tirmidhi' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'tashahhud-ibn-masud': {
    title: 'Tashahhud (narration of Ibn Mas‘ud)',
    group: 'Tashahhud',
    lines: [
      {
        ar: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ',
        tr: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat',
        en: 'All greetings, prayers and good things are for Allah.',
      },
      {
        ar: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        tr: 'As-salamu ‘alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh',
        en: 'Peace be upon you, O Prophet, and the mercy of Allah and His blessings.',
      },
      {
        ar: 'السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ',
        tr: 'As-salamu ‘alayna wa ‘ala ‘ibadillahis-salihin',
        en: 'Peace be upon us and upon the righteous servants of Allah.',
      },
      {
        ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        tr: 'Ashhadu an la ilaha illallah, wa ashhadu anna Muhammadan ‘abduhu wa rasuluh',
        en: 'I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and Messenger.',
      },
    ],
    note: 'The wording adopted in the Hanafi and Hanbali schools.',
    checkAgainst: [{ source: 'hadith-bukhari', locator: 'no. 831' }, { source: 'hadith-muslim', locator: 'no. 402' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'tashahhud-ibn-abbas': {
    title: 'Tashahhud (narration of Ibn ‘Abbas)',
    group: 'Tashahhud',
    lines: [
      {
        ar: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ',
        tr: 'At-tahiyyatul-mubarakatus-salawatut-tayyibatu lillah',
        en: 'All blessed greetings, prayers and good things are for Allah.',
      },
      {
        ar: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        tr: 'As-salamu ‘alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh',
        en: 'Peace be upon you, O Prophet, and the mercy of Allah and His blessings.',
      },
      {
        ar: 'السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ',
        tr: 'As-salamu ‘alayna wa ‘ala ‘ibadillahis-salihin',
        en: 'Peace be upon us and upon the righteous servants of Allah.',
      },
      {
        ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
        tr: 'Ashhadu an la ilaha illallah, wa ashhadu anna Muhammadan rasulullah',
        en: 'I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah.',
      },
    ],
    note: 'The wording adopted in the Shafi‘i school.',
    checkAgainst: [{ source: 'hadith-muslim', locator: 'no. 403' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'tashahhud-umar': {
    title: 'Tashahhud (narration of ‘Umar)',
    group: 'Tashahhud',
    lines: [
      {
        ar: 'التَّحِيَّاتُ لِلَّهِ، الزَّاكِيَاتُ لِلَّهِ، الطَّيِّبَاتُ الصَّلَوَاتُ لِلَّهِ',
        tr: 'At-tahiyyatu lillah, az-zakiyatu lillah, at-tayyibatus-salawatu lillah',
        en: 'All greetings are for Allah; all pure deeds are for Allah; all good things and prayers are for Allah.',
      },
      {
        ar: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        tr: 'As-salamu ‘alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh',
        en: 'Peace be upon you, O Prophet, and the mercy of Allah and His blessings.',
      },
      {
        ar: 'السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ',
        tr: 'As-salamu ‘alayna wa ‘ala ‘ibadillahis-salihin',
        en: 'Peace be upon us and upon the righteous servants of Allah.',
      },
      {
        ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        tr: 'Ashhadu an la ilaha illallahu wahdahu la sharika lah, wa ashhadu anna Muhammadan ‘abduhu wa rasuluh',
        en: 'I bear witness that there is no god but Allah alone, without partner, and I bear witness that Muhammad is His servant and Messenger.',
      },
    ],
    note: 'The wording adopted in the Maliki school, as taught by ‘Umar ibn al-Khattab from the pulpit and recorded in al-Muwatta’.',
    checkAgainst: [{ source: 'maliki-muwatta' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  salawat: {
    title: 'Salawat Ibrahimiyyah',
    group: 'Salawat and supplications',
    lines: [
      {
        ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
        tr: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad, kama sallayta ‘ala Ibrahima wa ‘ala ali Ibrahim, innaka Hamidun Majid',
        en: 'O Allah, send prayers upon Muhammad and the family of Muhammad, as You sent prayers upon Ibrahim and the family of Ibrahim. You are Praiseworthy, Glorious.',
      },
      {
        ar: 'اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
        tr: 'Allahumma barik ‘ala Muhammadin wa ‘ala ali Muhammad, kama barakta ‘ala Ibrahima wa ‘ala ali Ibrahim, innaka Hamidun Majid',
        en: 'O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim. You are Praiseworthy, Glorious.',
      },
    ],
    note: 'Several wordings are narrated, and each school teaches slightly different forms. This is one widely taught wording; the wording preferred by each school is awaiting review.',
    checkAgainst: [{ source: 'hadith-bukhari', locator: 'no. 3370' }, { source: 'hadith-muslim', locator: 'no. 406' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'dua-atina': {
    title: 'Rabbana atina',
    group: 'Salawat and supplications',
    lines: [
      {
        ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
        tr: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar',
        en: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
      },
    ],
    quranRef: 'al-Baqarah 2:201',
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'dua-four-refuges': {
    title: 'Seeking refuge from four things',
    group: 'Salawat and supplications',
    lines: [
      {
        ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ',
        tr: 'Allahumma inni a‘udhu bika min ‘adhabi jahannam, wa min ‘adhabil-qabr, wa min fitnatil-mahya wal-mamat, wa min sharri fitnatil-masihid-dajjal',
        en: 'O Allah, I seek refuge with You from the punishment of Hell, from the punishment of the grave, from the trials of life and death, and from the evil of the trial of the False Messiah.',
      },
    ],
    checkAgainst: [{ source: 'hadith-muslim', locator: 'no. 588' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  taslim: {
    title: 'Taslim',
    group: 'Ending the prayer',
    lines: [
      {
        ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        tr: 'As-salamu ‘alaykum wa rahmatullah',
        en: 'Peace be upon you, and the mercy of Allah.',
      },
    ],
    checkAgainst: [{ source: 'hadith-muslim' }, { source: 'hadith-abudawud' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'taslim-short': {
    title: 'Taslim (short form)',
    group: 'Ending the prayer',
    lines: [{ ar: 'السَّلَامُ عَلَيْكُمْ', tr: 'As-salamu ‘alaykum', en: 'Peace be upon you.' }],
    note: 'The wording taught in Maliki manuals for the single closing salam.',
    checkAgainst: [{ source: 'maliki-risalah' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'qunut-shafii': {
    title: 'Qunut (Allahumma-hdini)',
    group: 'Qunut',
    lines: [
      { ar: 'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ', tr: 'Allahumma-hdini fiman hadayt', en: 'O Allah, guide me among those You have guided,' },
      { ar: 'وَعَافِنِي فِيمَنْ عَافَيْتَ', tr: 'wa ‘afini fiman ‘afayt', en: 'grant me well-being among those You have granted well-being,' },
      { ar: 'وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ', tr: 'wa tawallani fiman tawallayt', en: 'take me into Your care among those You have taken into Your care,' },
      { ar: 'وَبَارِكْ لِي فِيمَا أَعْطَيْتَ', tr: 'wa barik li fima a‘tayt', en: 'bless me in what You have given,' },
      { ar: 'وَقِنِي شَرَّ مَا قَضَيْتَ', tr: 'wa qini sharra ma qadayt', en: 'and protect me from the evil of what You have decreed.' },
      { ar: 'فَإِنَّكَ تَقْضِي وَلَا يُقْضَىٰ عَلَيْكَ', tr: 'fa innaka taqdi wa la yuqda ‘alayk', en: 'For You decree, and none decrees over You.' },
      { ar: 'وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ', tr: 'wa innahu la yadhillu man walayt', en: 'The one You befriend is never humiliated.' },
      { ar: 'تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ', tr: 'tabarakta Rabbana wa ta‘alayt', en: 'Blessed are You, our Lord, and exalted.' },
    ],
    note: 'Taught by the Prophet ﷺ to al-Hasan ibn ‘Ali. Shafi‘i manuals add further phrases; these are awaiting review.',
    checkAgainst: [{ source: 'hadith-abudawud', locator: 'no. 1425' }, { source: 'hadith-tirmidhi', locator: 'no. 464' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },

  'qunut-maliki': {
    title: 'Qunut (Allahumma inna nasta‘inuka)',
    group: 'Qunut',
    lines: null, // Wording intentionally withheld until verified against the Maliki manuals.
    placeholder:
      'The qunut taught in Maliki manuals begins “Allahumma inna nasta‘inuka wa nastaghfiruk…”. Its full wording will be shown here once verified by a qualified Maliki teacher.',
    checkAgainst: [{ source: 'maliki-risalah' }],
    audio: null,
    reviewStatus: REVIEW.AWAITING,
  },
};

const ALL_GROUPS = [
  'Takbir and movement phrases',
  'Opening supplications',
  'Before al-Fatihah',
  'Al-Fatihah',
  'Short surahs',
  'Ruku‘ and sujud',
  'Tashahhud',
  'Salawat and supplications',
  'Ending the prayer',
  'Qunut',
];

/**
 * Recitations kept in this file but not shown anywhere in the app. The app is for
 * absolute beginners, so the opening supplications are left out (the guide's opening
 * step is hidden too: see HIDDEN_STAGES in guide/builder.js). Remove an id to show it again.
 */
export const HIDDEN_RECITATIONS = new Set(['istiftah-subhanaka', 'istiftah-wajjahtu']);

/** The recitations the app shows. */
export const VISIBLE_RECITATIONS = Object.fromEntries(Object.entries(RECITATIONS).filter(([id]) => !HIDDEN_RECITATIONS.has(id)));

/** Groups on the Recite page, leaving out any group whose recitations are all hidden. */
export const RECITATION_GROUPS = ALL_GROUPS.filter((g) => Object.values(VISIBLE_RECITATIONS).some((r) => r.group === g));

/** Short surahs offered as choices at the "additional surah" step. */
export const SHORT_SURAH_CHOICES = ['ikhlas', 'kawthar', 'asr', 'falaq', 'nas'];
