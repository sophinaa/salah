import { REVIEW } from '../review.js';

/**
 * MALIKI prayer guide — stage-by-stage data.
 * Self-contained on purpose: do not import stage content from another school.
 * Schema documented in data/guides/hanafi.js.
 */
export default {
  madhhab: 'maliki',
  standingPose: 'sides',
  sittingNote:
    'The Maliki school describes some differences in posture for women. These are awaiting scholarly review and are not yet shown.',
  stages: {
    intention: {
      title: 'Intention',
      arabicName: 'النية',
      pose: 'standing',
      movement: [
        'Stand calmly in a clean place.',
        'In your heart, intend the specific prayer you are about to pray, connected with the opening takbir.',
      ],
      recitations: [],
      rulings: [{ part: 'Intention', term: 'Fard', category: 'obligatory' }],
      notes: ['The intention is made in the heart. It does not need to be spoken aloud.'],
      differently:
        'All four schools agree the intention is in the heart. Malikis count it among the obligatory acts (fara’id) of the prayer, while some other schools classify it as a condition — the practical result is the same.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    qiblah: {
      title: 'Facing the qiblah',
      arabicName: 'استقبال القبلة',
      pose: 'qiblah',
      movement: ['Face the direction of the Ka‘bah in Makkah with your whole body.'],
      recitations: [],
      rulings: [{ part: 'Facing the qiblah', term: 'Shart', category: 'condition' }],
      notes: [],
      differently: 'Facing the qiblah is agreed upon by all four schools.',
      checkAgainst: ['maliki-risalah'],
      reviewStatus: REVIEW.AWAITING,
    },

    takbir: {
      title: 'Opening takbir',
      arabicName: 'تكبيرة الإحرام',
      pose: 'takbir',
      movement: ['Raise your hands to around shoulder level.', 'Say “Allahu akbar” while standing, then lower your hands.'],
      recitations: ['takbir'],
      rulings: [
        { part: 'Opening takbir, said standing', term: 'Fard', category: 'obligatory' },
        { part: 'Raising the hands', term: 'Fadilah (recommended)', category: 'recommended' },
      ],
      notes: ['Only the exact words “Allahu akbar” open the prayer.'],
      differently:
        'All schools begin with “Allahu akbar”. Descriptions of how high the hands are raised differ slightly between schools, based on different narrations.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    standing: {
      title: 'Standing',
      arabicName: 'القيام',
      pose: '@standing',
      movement: ['Let your hands rest by your sides (sadl).', 'Keep your gaze lowered and stand still.'],
      recitations: [],
      rulings: [
        { part: 'Standing for the takbir and al-Fatihah', term: 'Fard', category: 'obligatory' },
        { part: 'Leaving the hands by the sides', term: 'Mandub (well-known position)', category: 'recommended' },
      ],
      notes: [
        'Leaving the hands by the sides is the well-known practice of the school; folding them is also recognised within the school. Which you are taught may depend on your teacher.',
      ],
      differently:
        'Hanafis, Shafi‘is and Hanbalis fold the right hand over the left. The Maliki practice of sadl is connected with the school’s reliance on the established practice of Madinah.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    opening: {
      title: 'Opening supplication',
      arabicName: 'دعاء الاستفتاح',
      pose: '@standing',
      notPractised: true,
      movement: ['In obligatory prayers, begin directly with al-Fatihah after the opening takbir.'],
      recitations: [],
      rulings: [{ part: 'Opening supplication in obligatory prayer', term: 'Not recited (well-known position)', category: 'not-practised' }],
      notes: [],
      differently:
        'Hanafis and Hanbalis recite “Subhanaka Allahumma…” here, and Shafi‘is commonly recite “Wajjahtu…”. Each relies on narrations of the Prophet’s ﷺ practice.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    taawwudh: {
      title: 'Seeking refuge and the basmalah',
      arabicName: 'التعوذ والبسملة',
      pose: '@standing',
      notPractised: true,
      movement: ['In obligatory prayers, the well-known practice is to begin directly with “Al-hamdu lillahi Rabbil-‘alamin”.'],
      recitations: [],
      rulings: [
        { part: 'Ta‘awwudh and basmalah in obligatory prayer', term: 'Commonly not recited', category: 'not-practised' },
      ],
      notes: ['They may be recited in voluntary prayers.'],
      differently:
        'Hanafis and Hanbalis say the basmalah quietly. Shafi‘is treat it as a verse of al-Fatihah and say it aloud in audible prayers.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    fatihah: {
      title: 'Reciting al-Fatihah',
      arabicName: 'الفاتحة',
      pose: '@standing',
      movement: ['Recite Surah al-Fatihah, pausing gently at the end of each verse.'],
      recitations: ['fatihah'],
      rulings: [{ part: 'Reciting al-Fatihah (imam or praying alone)', term: 'Fard', category: 'obligatory' }],
      notes: [
        'Behind an imam, the follower listens in audible prayers and is encouraged to recite in quiet ones. Further detail awaiting scholarly review.',
        'Many Maliki communities recite in the Warsh or Qalun readings.',
      ],
      differently:
        'Shafi‘is require every person, including the follower, to recite al-Fatihah. Hanafis teach the follower to stay silent.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    ameen: {
      title: 'Saying Ameen',
      arabicName: 'التأمين',
      pose: '@standing',
      movement: ['After al-Fatihah, say “Amin” quietly.'],
      recitations: ['ameen'],
      rulings: [{ part: 'Saying Ameen', term: 'Mandub (recommended)', category: 'recommended' }],
      notes: ['The school has further detail about whether the imam says Ameen in audible prayers. Awaiting scholarly review.'],
      differently: 'In the Shafi‘i and Hanbali schools, Ameen is said aloud in prayers where the imam recites aloud.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    surah: {
      title: 'Reciting an additional surah',
      arabicName: 'السورة',
      pose: '@standing',
      movement: ['Recite a short surah after al-Fatihah.'],
      recitations: [],
      surahChoice: true,
      rulings: [{ part: 'Adding a surah in the first two rak‘ahs', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'All four schools add a surah in the first two rak‘ahs; in the Hanafi school it is classified as wajib.',
      checkAgainst: ['maliki-risalah'],
      reviewStatus: REVIEW.AWAITING,
    },

    qunutFajr: {
      position: 'before-ruku',
      title: 'Qunut in Fajr',
      arabicName: 'القنوت',
      pose: 'sides',
      movement: [
        'In the second rak‘ah of Fajr, after the surah and before ruku‘, recite the qunut quietly.',
        'Then continue into ruku‘.',
      ],
      recitations: ['qunut-maliki'],
      rulings: [{ part: 'Qunut in Fajr', term: 'Mustahabb (recommended)', category: 'recommended' }],
      notes: ['Whether the hands are raised, and other details of qunut, are awaiting scholarly review.'],
      differently:
        'Shafi‘is recite qunut after rising from ruku‘. Hanafis and Hanbalis do not recite qunut regularly in Fajr, except — in the Hanbali school — at times of communal calamity.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    ruku: {
      title: 'Moving into ruku‘',
      arabicName: 'الركوع',
      pose: 'ruku',
      movement: [
        'Say “Allahu akbar” as you bow.',
        'Place your hands on your knees.',
        'Keep your back straight and level.',
      ],
      recitations: ['takbir'],
      rulings: [
        { part: 'Bowing (ruku‘) with stillness', term: 'Fard', category: 'obligatory' },
        { part: 'Takbir when moving', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: ['Raising the hands at other points in the prayer has further detail within the school. Awaiting scholarly review.'],
      differently: 'Shafi‘is and Hanbalis raise their hands before going into ruku‘ and when rising from it.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    rukuDhikr: {
      title: 'Recitation in ruku‘',
      arabicName: 'تسبيح الركوع',
      pose: 'ruku',
      movement: ['Stay still in ruku‘ and glorify Allah.'],
      recitations: ['ruku'],
      rulings: [{ part: 'Glorification in ruku‘', term: 'Mandub (recommended)', category: 'recommended' }],
      notes: ['The Maliki school does not fix a specific number of repetitions.'],
      differently: 'Many teachers in other schools teach saying it three times; in the Hanbali school saying it once is wajib.',
      checkAgainst: ['maliki-risalah'],
      reviewStatus: REVIEW.AWAITING,
    },

    rising: {
      title: 'Rising from ruku‘',
      arabicName: 'الرفع من الركوع',
      pose: 'sides',
      movement: [
        'Rise until fully upright, saying “Sami‘allahu liman hamidah”.',
        'Then say “Allahumma Rabbana wa lakal-hamd”.',
        'Stand still with your hands by your sides.',
      ],
      recitations: ['sami', 'tahmid-allahumma'],
      rulings: [
        { part: 'Rising and standing upright', term: 'Fard', category: 'obligatory' },
        { part: '“Sami‘allahu liman hamidah” (imam or alone)', term: 'Sunnah', category: 'sunnah' },
        { part: '“Allahumma Rabbana…” (follower or alone)', term: 'Mandub (recommended)', category: 'recommended' },
      ],
      notes: [],
      differently: 'Shafi‘is and Hanbalis raise their hands as they rise.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    sujud1: {
      title: 'First sujud',
      arabicName: 'السجدة الأولى',
      pose: 'sujud',
      movement: [
        'Say “Allahu akbar” as you go down.',
        'Place your hands on the ground before your knees.',
        'Prostrate on your forehead and nose, and glorify Allah.',
      ],
      recitations: ['takbir', 'sujud'],
      rulings: [
        { part: 'Prostration with stillness', term: 'Fard', category: 'obligatory' },
        { part: 'Glorification in sujud', term: 'Mandub (recommended)', category: 'recommended' },
      ],
      notes: [],
      differently: 'Hanafis, Shafi‘is and Hanbalis commonly place the knees on the ground before the hands, based on a different narration.',
      checkAgainst: ['maliki-risalah'],
      reviewStatus: REVIEW.AWAITING,
    },

    jalsa: {
      title: 'Sitting between the two prostrations',
      arabicName: 'الجلوس بين السجدتين',
      pose: 'tawarruk',
      movement: [
        'Say “Allahu akbar” and sit up.',
        'Sit on your left hip with your left foot coming out beneath your right shin, and your right foot upright.',
        'Pause until still.',
      ],
      recitations: ['takbir'],
      rulings: [{ part: 'Rising from sujud and sitting with stillness', term: 'Fard', category: 'obligatory' }],
      notes: ['No specific supplication is fixed here; supplication is permitted.'],
      differently:
        'In the Maliki school every sitting of the prayer is in tawarruk. The other schools sit on the left foot (iftirash) between the prostrations.',
      checkAgainst: ['maliki-risalah'],
      reviewStatus: REVIEW.AWAITING,
    },

    sujud2: {
      title: 'Second sujud',
      arabicName: 'السجدة الثانية',
      pose: 'sujud',
      movement: ['Say “Allahu akbar” and prostrate again exactly as before.'],
      recitations: ['takbir', 'sujud'],
      rulings: [{ part: 'Prostration with stillness', term: 'Fard', category: 'obligatory' }],
      notes: [],
      differently: 'The two prostrations are agreed upon by all schools.',
      checkAgainst: ['maliki-risalah'],
      reviewStatus: REVIEW.AWAITING,
    },

    nextRakah: {
      title: 'Beginning the next rak‘ah',
      arabicName: 'القيام للركعة التالية',
      pose: '@standing',
      movement: ['Say “Allahu akbar” as you rise to standing.', 'Let your hands rest by your sides.'],
      recitations: ['takbir'],
      rulings: [{ part: 'Takbir when moving', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'Shafi‘is sit briefly before standing up.',
      checkAgainst: ['maliki-risalah'],
      reviewStatus: REVIEW.AWAITING,
    },

    firstTashahhud: {
      title: 'First tashahhud',
      arabicName: 'التشهد الأول',
      pose: 'tawarruk',
      movement: ['Sit in tawarruk.', 'Recite the tashahhud, then stand for the third rak‘ah.'],
      recitations: ['tashahhud-umar'],
      rulings: [
        { part: 'The first sitting', term: 'Sunnah', category: 'sunnah' },
        { part: 'Reciting the tashahhud', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: ['How the index finger is used during the tashahhud is awaiting review by a qualified Maliki teacher.'],
      differently:
        'Malikis use the tashahhud that ‘Umar taught from the pulpit, recorded in al-Muwatta’. Hanafis and Hanbalis use the narration of Ibn Mas‘ud, and Shafi‘is that of Ibn ‘Abbas.',
      checkAgainst: ['maliki-risalah', 'maliki-muwatta'],
      reviewStatus: REVIEW.AWAITING,
    },

    standThird: {
      title: 'Standing for the third rak‘ah',
      arabicName: 'القيام للثالثة',
      pose: '@standing',
      movement: [
        'Stand up, saying “Allahu akbar” once you are fully upright.',
        'In the third and fourth rak‘ahs recite only al-Fatihah.',
      ],
      recitations: ['takbir'],
      rulings: [{ part: 'Takbir', term: 'Sunnah', category: 'sunnah' }],
      notes: ['Delaying the takbir until fully upright here is commonly taught in the Maliki school. Awaiting scholarly review.'],
      differently: 'Shafi‘is and Hanbalis raise their hands when standing up after the first tashahhud.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    finalTashahhud: {
      title: 'Final tashahhud',
      arabicName: 'التشهد الأخير',
      pose: 'tawarruk',
      movement: ['Sit in tawarruk and recite the tashahhud.'],
      recitations: ['tashahhud-umar'],
      rulings: [
        { part: 'Reciting the tashahhud', term: 'Sunnah', category: 'sunnah' },
        { part: 'Sitting for the salam', term: 'Fard', category: 'obligatory' },
      ],
      notes: ['How the index finger is used during the tashahhud is awaiting review by a qualified Maliki teacher.'],
      differently: 'Hanafis sit on the left foot (iftirash) in both sittings. Shafi‘is sit in tawarruk only in the final sitting.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    salawat: {
      title: 'Salawat upon the Prophet ﷺ',
      arabicName: 'الصلاة على النبي ﷺ',
      pose: 'tawarruk',
      movement: ['Remain seated and send prayers upon the Prophet ﷺ.'],
      recitations: ['salawat'],
      rulings: [{ part: 'Salawat in the final sitting', term: 'Sunnah or fadilah (classified differently within the school)', category: 'mixed' }],
      notes: [],
      differently: 'In the Shafi‘i and Hanbali schools this is an essential part (rukn) of the prayer.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },

    finalDua: {
      title: 'Final supplication',
      arabicName: 'الدعاء',
      pose: 'tawarruk',
      movement: ['Make a short supplication before the salam.'],
      recitations: ['dua-atina'],
      rulings: [{ part: 'Supplication before the salam', term: 'Mandub (recommended)', category: 'recommended' }],
      notes: [],
      differently: 'All schools encourage a supplication here.',
      checkAgainst: ['maliki-risalah'],
      reviewStatus: REVIEW.AWAITING,
    },

    taslim: {
      title: 'Taslim',
      arabicName: 'السلام',
      pose: 'taslim',
      movement: ['Say “As-salamu ‘alaykum” once, facing forward and turning slightly to the right as you finish.'],
      recitations: ['taslim-short'],
      rulings: [{ part: 'The closing salam', term: 'Fard', category: 'obligatory' }],
      notes: ['A follower in congregation has additional salams (in reply to the imam and to the left). Awaiting scholarly review.'],
      differently: 'Hanafis, Shafi‘is and Hanbalis say two salams, to the right and to the left.',
      checkAgainst: ['maliki-risalah', 'maliki-khalil'],
      reviewStatus: REVIEW.AWAITING,
    },
  },
};
