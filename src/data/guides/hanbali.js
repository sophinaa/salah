import { REVIEW } from '../review.js';

/**
 * HANBALI prayer guide — stage-by-stage data.
 * Self-contained on purpose: do not import stage content from another school.
 * Schema documented in data/guides/hanafi.js.
 */
export default {
  madhhab: 'hanbali',
  standingPose: 'folded-low',
  sittingNote:
    'The Hanbali school describes some differences in posture for women. These are awaiting scholarly review and are not yet shown.',
  stages: {
    intention: {
      title: 'Intention',
      arabicName: 'النية',
      pose: 'standing',
      movement: ['Stand calmly in a clean place.', 'In your heart, intend the specific prayer you are about to pray.'],
      recitations: [],
      rulings: [{ part: 'Intention', term: 'Shart', category: 'condition' }],
      notes: ['The intention is made in the heart. It does not need to be spoken aloud.'],
      differently: 'All four schools agree the intention is in the heart.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    qiblah: {
      title: 'Facing the qiblah',
      arabicName: 'استقبال القبلة',
      pose: 'qiblah',
      movement: ['Face the direction of the Ka‘bah in Makkah.', 'Lower your gaze to the place where you will prostrate.'],
      recitations: [],
      rulings: [{ part: 'Facing the qiblah', term: 'Shart', category: 'condition' }],
      notes: [],
      differently: 'Facing the qiblah is agreed upon by all four schools.',
      checkAgainst: ['hanbali-zad'],
      reviewStatus: REVIEW.AWAITING,
    },

    takbir: {
      title: 'Opening takbir',
      arabicName: 'تكبيرة الإحرام',
      pose: 'takbir',
      movement: ['Raise your hands to shoulder level with the fingers together.', 'Say “Allahu akbar”.'],
      recitations: ['takbir'],
      rulings: [
        { part: 'Opening takbir', term: 'Rukn', category: 'obligatory' },
        { part: 'Raising the hands', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'Descriptions of how high the hands are raised differ slightly between schools — from shoulder level to the earlobes.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    standing: {
      title: 'Standing',
      arabicName: 'القيام',
      pose: '@standing',
      movement: ['Place your right hand over your left wrist.', 'Rest them below the navel.'],
      recitations: [],
      rulings: [
        { part: 'Standing (for those able)', term: 'Rukn', category: 'obligatory' },
        { part: 'Folding the hands', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [
        'Several reports are recognised within the school concerning the exact placement of the hands. The placement shown is the one commonly taught and is awaiting source verification and scholarly review.',
      ],
      differently:
        'Shafi‘is fold the hands above the navel and below the chest; the well-known Maliki practice is to rest them by the sides.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    opening: {
      title: 'Opening supplication',
      arabicName: 'دعاء الاستفتاح',
      pose: '@standing',
      movement: ['Quietly recite the opening supplication.'],
      recitations: ['istiftah-subhanaka'],
      rulings: [{ part: 'Opening supplication', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'Shafi‘is commonly recite “Wajjahtu…”. In the Maliki school no opening supplication is recited in obligatory prayers.',
      checkAgainst: ['hanbali-zad'],
      reviewStatus: REVIEW.AWAITING,
    },

    taawwudh: {
      title: 'Seeking refuge and the basmalah',
      arabicName: 'التعوذ والبسملة',
      pose: '@standing',
      movement: ['Quietly say the ta‘awwudh.', 'Then quietly say the basmalah.'],
      recitations: ['taawwudh', 'basmalah'],
      rulings: [
        { part: 'Ta‘awwudh', term: 'Sunnah', category: 'sunnah' },
        { part: 'Basmalah (quietly)', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: ['In the Hanbali school the basmalah is not counted as a verse of al-Fatihah.'],
      differently: 'Shafi‘is treat the basmalah as a verse of al-Fatihah and say it aloud in audible prayers.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      variants: {
        laterRakah: {
          title: 'Saying the basmalah',
          movement: ['Quietly say the basmalah before al-Fatihah.'],
          recitations: ['basmalah'],
          rulings: [{ part: 'Basmalah (quietly)', term: 'Sunnah', category: 'sunnah' }],
        },
      },
      reviewStatus: REVIEW.AWAITING,
    },

    fatihah: {
      title: 'Reciting al-Fatihah',
      arabicName: 'الفاتحة',
      pose: '@standing',
      movement: ['Recite Surah al-Fatihah, pausing gently at the end of each verse.'],
      recitations: ['fatihah'],
      rulings: [{ part: 'Reciting al-Fatihah (imam or praying alone)', term: 'Rukn', category: 'obligatory' }],
      notes: ['For the follower, the imam’s recitation suffices; the follower is encouraged to recite in quiet prayers. Awaiting scholarly review.'],
      differently: 'Shafi‘is require the follower to recite al-Fatihah in every case; Hanafis teach the follower to stay silent.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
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
      checkAgainst: ['hanbali-zad'],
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
      notes: [],
      differently: 'All four schools add a surah in the first two rak‘ahs; in the Hanafi school it is wajib.',
      checkAgainst: ['hanbali-zad'],
      reviewStatus: REVIEW.AWAITING,
    },

    ruku: {
      title: 'Moving into ruku‘',
      arabicName: 'الركوع',
      pose: 'ruku',
      movement: ['Raise your hands to shoulder level, saying “Allahu akbar”, and bow.', 'Hold your knees and keep your back level.'],
      recitations: ['takbir'],
      rulings: [
        { part: 'Bowing with stillness', term: 'Rukn', category: 'obligatory' },
        { part: 'Takbir when moving', term: 'Wajib', category: 'necessary' },
        { part: 'Raising the hands', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'Hanafis and Malikis do not regularly raise their hands here.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    rukuDhikr: {
      title: 'Recitation in ruku‘',
      arabicName: 'تسبيح الركوع',
      pose: 'ruku',
      movement: ['Stay still in ruku‘ and say the glorification — at least once, and preferably three times.'],
      recitations: ['ruku'],
      rulings: [
        { part: 'Saying it once', term: 'Wajib', category: 'necessary' },
        { part: 'Repeating it (e.g. three times)', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'The other schools classify this glorification as sunnah or recommended.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    rising: {
      title: 'Rising from ruku‘',
      arabicName: 'الرفع من الركوع',
      pose: 'sides',
      movement: [
        'Rise while raising your hands to shoulder level, saying “Sami‘allahu liman hamidah”.',
        'Once upright, say “Rabbana wa lakal-hamd”.',
      ],
      recitations: ['sami', 'tahmid-walakal'],
      rulings: [
        { part: 'Rising and standing upright', term: 'Rukn', category: 'obligatory' },
        { part: '“Sami‘allahu…” (imam or alone) and “Rabbana wa lakal-hamd”', term: 'Wajib', category: 'necessary' },
        { part: 'Raising the hands', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: ['A follower says only “Rabbana wa lakal-hamd”.'],
      differently: 'Hanafis and Malikis do not raise the hands here. Shafi‘is have everyone say both phrases.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    sujud1: {
      title: 'First sujud',
      arabicName: 'السجدة الأولى',
      pose: 'sujud',
      movement: [
        'Say “Allahu akbar” as you go down.',
        'Place your knees, then your hands, then your forehead and nose — prostrating on the seven limbs.',
        'Say the glorification at least once, preferably three times.',
      ],
      recitations: ['takbir', 'sujud'],
      rulings: [
        { part: 'Prostration on the seven limbs', term: 'Rukn', category: 'obligatory' },
        { part: 'Glorification, once', term: 'Wajib', category: 'necessary' },
      ],
      notes: [],
      differently: 'In the Maliki school the hands are commonly placed down before the knees.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    jalsa: {
      title: 'Sitting between the two prostrations',
      arabicName: 'الجلوس بين السجدتين',
      pose: 'iftirash',
      movement: [
        'Say “Allahu akbar” and sit on your left foot with your right foot upright.',
        'Say “Rabbighfir li” at least once.',
      ],
      recitations: ['takbir', 'jalsa-short'],
      rulings: [
        { part: 'Sitting with stillness', term: 'Rukn', category: 'obligatory' },
        { part: '“Rabbighfir li”, once', term: 'Wajib', category: 'necessary' },
      ],
      notes: [],
      differently: 'Hanafis do not require a specific supplication here; Malikis sit in tawarruk.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    sujud2: {
      title: 'Second sujud',
      arabicName: 'السجدة الثانية',
      pose: 'sujud',
      movement: ['Say “Allahu akbar” and prostrate again exactly as before.'],
      recitations: ['takbir', 'sujud'],
      rulings: [
        { part: 'Prostration', term: 'Rukn', category: 'obligatory' },
        { part: 'Glorification, once', term: 'Wajib', category: 'necessary' },
      ],
      notes: [],
      differently: 'The two prostrations are agreed upon by all schools.',
      checkAgainst: ['hanbali-zad'],
      reviewStatus: REVIEW.AWAITING,
    },

    nextRakah: {
      title: 'Beginning the next rak‘ah',
      arabicName: 'القيام للركعة التالية',
      pose: '@standing',
      movement: ['Say “Allahu akbar” and rise on the balls of your feet, supporting yourself on your knees.', 'Fold your hands again.'],
      recitations: ['takbir'],
      rulings: [{ part: 'Takbir when moving', term: 'Wajib', category: 'necessary' }],
      notes: [],
      differently: 'Shafi‘is sit briefly before standing up and push up with their hands.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },

    firstTashahhud: {
      title: 'First tashahhud',
      arabicName: 'التشهد الأول',
      pose: 'iftirash',
      movement: ['Sit on your left foot with your right foot upright.', 'Recite the tashahhud, then stand.'],
      recitations: ['tashahhud-ibn-masud'],
      rulings: [{ part: 'First tashahhud and its sitting', term: 'Wajib', category: 'necessary' }],
      notes: ['How the index finger is used during the tashahhud is awaiting review by a qualified Hanbali teacher.'],
      differently: 'In the Shafi‘i and Maliki schools the first tashahhud is sunnah.',
      checkAgainst: ['hanbali-zad', 'hadith-bukhari'],
      reviewStatus: REVIEW.AWAITING,
    },

    standThird: {
      title: 'Standing for the third rak‘ah',
      arabicName: 'القيام للثالثة',
      pose: '@standing',
      movement: [
        'Say “Allahu akbar” and stand up, raising your hands as you stand.',
        'In the third and fourth rak‘ahs recite only al-Fatihah.',
      ],
      recitations: ['takbir'],
      rulings: [
        { part: 'Takbir', term: 'Wajib', category: 'necessary' },
        { part: 'Raising the hands', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'Hanafis and Malikis do not raise their hands here.',
      checkAgainst: ['hanbali-zad'],
      reviewStatus: REVIEW.AWAITING,
    },

    finalTashahhud: {
      title: 'Final tashahhud',
      arabicName: 'التشهد الأخير',
      pose: 'tawarruk',
      movement: [
        'In a prayer with two tashahhuds, sit in tawarruk: on your left hip with your left foot coming out beneath your right shin.',
        'Recite the tashahhud.',
      ],
      recitations: ['tashahhud-ibn-masud'],
      rulings: [
        { part: 'Final tashahhud', term: 'Rukn', category: 'obligatory' },
        { part: 'Sitting for it', term: 'Rukn', category: 'obligatory' },
      ],
      notes: ['How the index finger is used during the tashahhud is awaiting review by a qualified Hanbali teacher.'],
      differently: 'Shafi‘is sit in tawarruk in the final sitting of every prayer; Hanafis sit in iftirash.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      variants: {
        twoRakah: {
          pose: 'iftirash',
          movement: [
            'In a two-rak‘ah prayer there is only one tashahhud, so sit on your left foot with your right foot upright (iftirash).',
            'Recite the tashahhud.',
          ],
        },
      },
      reviewStatus: REVIEW.AWAITING,
    },

    salawat: {
      title: 'Salawat upon the Prophet ﷺ',
      arabicName: 'الصلاة على النبي ﷺ',
      pose: 'tawarruk',
      movement: ['Remain seated and send prayers upon the Prophet ﷺ.'],
      recitations: ['salawat'],
      rulings: [{ part: 'Salawat in the final tashahhud', term: 'Rukn', category: 'obligatory' }],
      notes: [],
      differently: 'Hanafis classify the salawat here as sunnah.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      variants: { twoRakah: { pose: 'iftirash' } },
      reviewStatus: REVIEW.AWAITING,
    },

    finalDua: {
      title: 'Final supplication',
      arabicName: 'الدعاء',
      pose: 'tawarruk',
      movement: ['Seek refuge with Allah and make a supplication before the salam.'],
      recitations: ['dua-four-refuges'],
      rulings: [{ part: 'Supplication before the salam', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'All schools encourage a supplication here.',
      checkAgainst: ['hanbali-zad', 'hadith-muslim'],
      variants: { twoRakah: { pose: 'iftirash' } },
      reviewStatus: REVIEW.AWAITING,
    },

    taslim: {
      title: 'Taslim',
      arabicName: 'التسليم',
      pose: 'taslim',
      movement: ['Turn your head to the right and say the salam.', 'Then turn to the left and say it again.'],
      recitations: ['taslim'],
      rulings: [{ part: 'Both salams', term: 'Rukn', category: 'obligatory' }],
      notes: [],
      differently: 'Shafi‘is regard only the first salam as essential; Malikis commonly say a single salam.',
      checkAgainst: ['hanbali-zad', 'hanbali-rawd'],
      reviewStatus: REVIEW.AWAITING,
    },
  },
};
