import { REVIEW } from '../review.js';

/**
 * SHAFI‘I prayer guide — stage-by-stage data.
 * Self-contained on purpose: do not import stage content from another school.
 * Schema documented in data/guides/hanafi.js.
 */
export default {
  madhhab: 'shafii',
  standingPose: 'folded-mid',
  sittingNote:
    'The Shafi‘i school describes some differences in posture for women. These are awaiting scholarly review and are not yet shown.',
  stages: {
    intention: {
      title: 'Intention',
      arabicName: 'النية',
      pose: 'standing',
      movement: [
        'Stand calmly in a clean place.',
        'In your heart, intend the specific prayer — for example, “the obligatory Fajr prayer” — at the same time as the opening takbir.',
      ],
      recitations: [],
      rulings: [{ part: 'Intention', term: 'Rukn', category: 'obligatory' }],
      notes: ['The intention is made in the heart. Some Shafi‘i teachers recommend saying it quietly beforehand to help focus the heart; this is not required.'],
      differently:
        'All four schools agree the intention is in the heart. Shafi‘is count it as the first essential part (rukn) of the prayer; others classify it as a condition.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    qiblah: {
      title: 'Facing the qiblah',
      arabicName: 'استقبال القبلة',
      pose: 'qiblah',
      movement: ['Face the direction of the Ka‘bah in Makkah with your chest.', 'Lower your gaze to the place where you will prostrate.'],
      recitations: [],
      rulings: [{ part: 'Facing the qiblah', term: 'Shart', category: 'condition' }],
      notes: [],
      differently: 'Facing the qiblah is agreed upon by all four schools.',
      checkAgainst: ['shafii-minhaj'],
      reviewStatus: REVIEW.AWAITING,
    },

    takbir: {
      title: 'Opening takbir',
      arabicName: 'تكبيرة الإحرام',
      pose: 'takbir',
      movement: ['Raise your hands to shoulder level, palms facing the qiblah.', 'Say “Allahu akbar”.'],
      recitations: ['takbir'],
      rulings: [
        { part: 'Opening takbir', term: 'Rukn', category: 'obligatory' },
        { part: 'Raising the hands', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'Descriptions of how high the hands are raised differ slightly between schools — from shoulder level to the earlobes.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    standing: {
      title: 'Standing',
      arabicName: 'القيام',
      pose: '@standing',
      movement: ['Place your right hand over your left.', 'Rest them above the navel and below the chest.'],
      recitations: [],
      rulings: [
        { part: 'Standing (for those able)', term: 'Rukn', category: 'obligatory' },
        { part: 'Placing the hands', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently:
        'Hanafis fold the hands below the navel; the well-known Maliki practice is to rest them by the sides; the Hanbali school records reports about the exact placement.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    opening: {
      title: 'Opening supplication',
      arabicName: 'دعاء الاستفتاح',
      pose: '@standing',
      movement: ['Quietly recite the opening supplication.'],
      recitations: ['istiftah-wajjahtu'],
      rulings: [{ part: 'Opening supplication', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently:
        'Hanafis and Hanbalis recite “Subhanaka Allahumma…”. In the Maliki school no opening supplication is recited in obligatory prayers.',
      checkAgainst: ['shafii-minhaj', 'hadith-muslim'],
      reviewStatus: REVIEW.AWAITING,
    },

    taawwudh: {
      title: 'Seeking refuge and the basmalah',
      arabicName: 'التعوذ والبسملة',
      pose: '@standing',
      movement: ['Quietly say the ta‘awwudh.', 'Then say the basmalah as the first verse of al-Fatihah.'],
      recitations: ['taawwudh', 'basmalah'],
      rulings: [
        { part: 'Ta‘awwudh (quietly)', term: 'Sunnah', category: 'sunnah' },
        { part: 'Basmalah — a verse of al-Fatihah', term: 'Rukn (as part of al-Fatihah)', category: 'obligatory' },
      ],
      notes: [],
      differently:
        'Hanafis and Hanbalis say the basmalah quietly and do not count it as a verse of al-Fatihah. Maliki practice commonly does not recite it in obligatory prayers.',
      checkAgainst: ['shafii-minhaj', 'shafii-majmu'],
      variants: {
        laterRakah: {
          movement: ['Quietly say the ta‘awwudh (recommended in every rak‘ah).', 'Then say the basmalah as the first verse of al-Fatihah.'],
        },
      },
      reviewStatus: REVIEW.AWAITING,
    },

    fatihah: {
      title: 'Reciting al-Fatihah',
      arabicName: 'الفاتحة',
      pose: '@standing',
      movement: ['Recite Surah al-Fatihah completely and correctly, pausing gently at the end of each verse.'],
      recitations: ['fatihah'],
      rulings: [{ part: 'Reciting al-Fatihah in every rak‘ah', term: 'Rukn', category: 'obligatory' }],
      notes: ['In the Shafi‘i school this applies to everyone, including the follower behind an imam.'],
      differently: 'Hanafis teach the follower to listen silently; Malikis have the follower listen in audible prayers.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    ameen: {
      title: 'Saying Ameen',
      arabicName: 'التأمين',
      pose: '@standing',
      movement: ['After al-Fatihah, say “Amin”.', 'In audible prayers it is said aloud; in quiet prayers, quietly.'],
      recitations: ['ameen'],
      rulings: [{ part: 'Saying Ameen', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'Hanafis and Malikis generally say Ameen quietly.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      variants: {
        quiet: { movement: ['After al-Fatihah, say “Amin” quietly — this is a quiet rak‘ah.'] },
      },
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
      notes: ['Behind an imam who recites aloud, the follower listens rather than reciting a surah.'],
      differently: 'All four schools add a surah in the first two rak‘ahs; in the Hanafi school it is wajib.',
      checkAgainst: ['shafii-minhaj'],
      reviewStatus: REVIEW.AWAITING,
    },

    ruku: {
      title: 'Moving into ruku‘',
      arabicName: 'الركوع',
      pose: 'ruku',
      movement: [
        'Raise your hands to shoulder level, saying “Allahu akbar”, and bow.',
        'Hold your knees, keeping your back and neck level.',
      ],
      recitations: ['takbir'],
      rulings: [
        { part: 'Bowing with stillness', term: 'Rukn', category: 'obligatory' },
        { part: 'Raising the hands and takbir', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'Hanafis and Malikis do not regularly raise their hands here; they rely on narrations in which the hands are raised at the start of the prayer.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    rukuDhikr: {
      title: 'Recitation in ruku‘',
      arabicName: 'تسبيح الركوع',
      pose: 'ruku',
      movement: ['Stay still in ruku‘ and say the glorification three times.'],
      recitations: ['ruku'],
      rulings: [{ part: 'Glorification in ruku‘', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'In the Hanbali school saying it once is wajib.',
      checkAgainst: ['shafii-minhaj'],
      reviewStatus: REVIEW.AWAITING,
    },

    rising: {
      title: 'Rising from ruku‘',
      arabicName: 'الاعتدال',
      pose: 'sides',
      movement: [
        'Rise while raising your hands to shoulder level, saying “Sami‘allahu liman hamidah”.',
        'Once upright, lower your hands and say “Rabbana lakal-hamd”.',
        'Stand still for a moment.',
      ],
      recitations: ['sami', 'tahmid-lakal'],
      rulings: [
        { part: 'Standing upright with stillness (i‘tidal)', term: 'Rukn', category: 'obligatory' },
        { part: 'Raising the hands and the words of praise', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: ['In the Shafi‘i school the imam, the follower and someone praying alone all say both phrases.'],
      differently: 'Hanafis teach that the imam says the first phrase and the follower the second.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    qunutFajr: {
      position: 'after-rising',
      title: 'Qunut in Fajr',
      arabicName: 'القنوت',
      pose: 'qunut',
      movement: [
        'In the second rak‘ah of Fajr, after rising from ruku‘, raise your hands and recite the qunut.',
        'Then say “Allahu akbar” and go down into sujud.',
      ],
      recitations: ['qunut-shafii'],
      rulings: [{ part: 'Qunut in Fajr', term: 'Sunnah (ab‘ad)', category: 'sunnah' }],
      notes: ['In the Shafi‘i school, if it is left out, a prostration of forgetfulness (sujud al-sahw) is recommended. Awaiting scholarly review.'],
      differently:
        'Malikis recite qunut before ruku‘. Hanafis and Hanbalis do not recite it regularly in Fajr, except — in the Hanbali school — at times of communal calamity.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    sujud1: {
      title: 'First sujud',
      arabicName: 'السجدة الأولى',
      pose: 'sujud',
      movement: [
        'Say “Allahu akbar” as you go down.',
        'Place your knees, then your hands, then your forehead and nose on the ground.',
        'Say the glorification three times.',
      ],
      recitations: ['takbir', 'sujud'],
      rulings: [
        { part: 'Prostration with stillness', term: 'Rukn', category: 'obligatory' },
        { part: 'Glorification in sujud', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'In the Maliki school the hands are commonly placed down before the knees.',
      checkAgainst: ['shafii-minhaj'],
      reviewStatus: REVIEW.AWAITING,
    },

    jalsa: {
      title: 'Sitting between the two prostrations',
      arabicName: 'الجلوس بين السجدتين',
      pose: 'iftirash',
      movement: [
        'Say “Allahu akbar” and sit on your left foot with your right foot upright.',
        'Rest your hands on your thighs, pause until still, and ask for forgiveness.',
      ],
      recitations: ['takbir', 'jalsa-long'],
      rulings: [
        { part: 'Sitting with stillness', term: 'Rukn', category: 'obligatory' },
        { part: 'Supplication', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'Malikis sit in tawarruk here. Hanafis do not require a specific supplication.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    sujud2: {
      title: 'Second sujud',
      arabicName: 'السجدة الثانية',
      pose: 'sujud',
      movement: ['Say “Allahu akbar” and prostrate again exactly as before.'],
      recitations: ['takbir', 'sujud'],
      rulings: [{ part: 'Prostration with stillness', term: 'Rukn', category: 'obligatory' }],
      notes: [],
      differently: 'The two prostrations are agreed upon by all schools.',
      checkAgainst: ['shafii-minhaj'],
      reviewStatus: REVIEW.AWAITING,
    },

    nextRakah: {
      title: 'Beginning the next rak‘ah',
      arabicName: 'القيام للركعة التالية',
      pose: '@standing',
      movement: [
        'Say “Allahu akbar” and sit up briefly (the “sitting of rest”).',
        'Push up from the ground with your hands to stand, and fold your hands again.',
      ],
      recitations: ['takbir'],
      rulings: [{ part: 'Brief sitting and pushing up with the hands', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'Hanafis, and many Hanbalis, rise directly without the sitting of rest.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    firstTashahhud: {
      title: 'First tashahhud',
      arabicName: 'التشهد الأول',
      pose: 'iftirash',
      movement: [
        'Sit on your left foot with your right foot upright.',
        'Recite the tashahhud, then stand for the third rak‘ah.',
      ],
      recitations: ['tashahhud-ibn-abbas'],
      rulings: [{ part: 'First sitting and tashahhud', term: 'Sunnah (ab‘ad)', category: 'sunnah' }],
      notes: [
        'The Shafi‘i school also recommends a short salawat after the first tashahhud. Awaiting scholarly review.',
        'How the index finger is used during the tashahhud is awaiting review by a qualified Shafi‘i teacher.',
      ],
      differently: 'In the Hanbali school the first tashahhud is wajib, and in the Hanafi school wajib (in its own sense).',
      checkAgainst: ['shafii-minhaj', 'hadith-muslim'],
      reviewStatus: REVIEW.AWAITING,
    },

    standThird: {
      title: 'Standing for the third rak‘ah',
      arabicName: 'القيام للثالثة',
      pose: '@standing',
      movement: [
        'Say “Allahu akbar” and stand up.',
        'Raise your hands to shoulder level as you stand, then fold them.',
        'In the third and fourth rak‘ahs recite only al-Fatihah.',
      ],
      recitations: ['takbir'],
      rulings: [{ part: 'Raising the hands and takbir', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'Hanafis and Malikis do not raise their hands here.',
      checkAgainst: ['shafii-minhaj'],
      reviewStatus: REVIEW.AWAITING,
    },

    finalTashahhud: {
      title: 'Final tashahhud',
      arabicName: 'التشهد الأخير',
      pose: 'tawarruk',
      movement: [
        'Sit in tawarruk: on your left hip, with your left foot coming out beneath your right shin and your right foot upright.',
        'Recite the tashahhud.',
      ],
      recitations: ['tashahhud-ibn-abbas'],
      rulings: [
        { part: 'Final tashahhud', term: 'Rukn', category: 'obligatory' },
        { part: 'Sitting for it', term: 'Rukn', category: 'obligatory' },
      ],
      notes: [
        'Shafi‘is sit in tawarruk in the final sitting of every prayer, including two-rak‘ah prayers.',
        'How the index finger is used during the tashahhud is awaiting review by a qualified Shafi‘i teacher.',
      ],
      differently: 'Hanafis sit in iftirash here. Hanbalis sit in tawarruk only in prayers that have two tashahhuds.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    salawat: {
      title: 'Salawat upon the Prophet ﷺ',
      arabicName: 'الصلاة على النبي ﷺ',
      pose: 'tawarruk',
      movement: ['Remain seated and send prayers upon the Prophet ﷺ.'],
      recitations: ['salawat'],
      rulings: [
        { part: 'Salawat upon the Prophet ﷺ (minimum wording)', term: 'Rukn', category: 'obligatory' },
        { part: 'The complete Ibrahimiyyah wording', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'Hanafis classify the salawat here as sunnah.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },

    finalDua: {
      title: 'Final supplication',
      arabicName: 'الدعاء',
      pose: 'tawarruk',
      movement: ['Make a supplication before the salam.'],
      recitations: ['dua-four-refuges', 'dua-atina'],
      rulings: [{ part: 'Supplication before the salam', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'All schools encourage a supplication here.',
      checkAgainst: ['shafii-minhaj', 'hadith-muslim'],
      reviewStatus: REVIEW.AWAITING,
    },

    taslim: {
      title: 'Taslim',
      arabicName: 'التسليم',
      pose: 'taslim',
      movement: ['Turn your head to the right and say the salam.', 'Then turn to the left and say it again.'],
      recitations: ['taslim'],
      rulings: [
        { part: 'First salam', term: 'Rukn', category: 'obligatory' },
        { part: 'Second salam', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'In the Maliki school a single salam is commonly said. Hanbalis regard both salams as essential.',
      checkAgainst: ['shafii-minhaj', 'shafii-umdah'],
      reviewStatus: REVIEW.AWAITING,
    },
  },
};
