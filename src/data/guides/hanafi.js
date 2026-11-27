import { REVIEW } from '../review.js';

/**
 * HANAFI prayer guide — stage-by-stage data.
 *
 * Self-contained on purpose: do not import stage content from another school.
 *
 * Stage schema:
 *   title, arabicName, pose            — pose ids are drawn by js/components/illustrations.js;
 *                                         '@standing' resolves to `standingPose` below.
 *   movement: string[]                  — what to do, in order
 *   recitations: string[]               — ids from data/recitations.js
 *   surahChoice: boolean                — offer the short-surah picker
 *   rulings: [{ part, term, category }] — provisional classification in this school
 *   notes: string[]
 *   differently: string                 — "Why might I see someone doing this differently?"
 *   checkAgainst: string[]              — manuals (ids in data/sources.js) this ruling still has to be checked against. NOT shown as sources.
 *   verifiedSources?: [{source, locator, checkedOn}] — added only once the ruling has actually been checked
 *   notPractised: boolean               — stage is shown only as an explanatory note
 *   variants: { laterRakah | twoRakah | quiet : partial overrides }
 *   reviewStatus
 */
export default {
  madhhab: 'hanafi',
  standingPose: 'folded-low',
  sittingNote:
    'The Hanafi school describes some differences in posture for women, for example in sitting and prostration. These are awaiting scholarly review and are not yet shown.',
  stages: {
    intention: {
      title: 'Intention',
      arabicName: 'النية',
      pose: 'standing',
      movement: [
        'Stand calmly in a clean place.',
        'In your heart, intend the specific prayer you are about to pray — for example, “the two obligatory rak‘ahs of Fajr”.',
      ],
      recitations: [],
      rulings: [{ part: 'Intention', term: 'Shart', category: 'condition' }],
      notes: ['The intention is made in the heart. It does not need to be spoken aloud.'],
      differently:
        'All four schools agree the intention is in the heart. Some people quietly say their intention with the tongue as well; scholars discuss whether this is recommended, but it is never required to say it aloud.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    qiblah: {
      title: 'Facing the qiblah',
      arabicName: 'استقبال القبلة',
      pose: 'qiblah',
      movement: ['Face the direction of the Ka‘bah in Makkah with your whole body.', 'Lower your gaze to the place where you will prostrate.'],
      recitations: [],
      rulings: [{ part: 'Facing the qiblah', term: 'Shart', category: 'condition' }],
      notes: [],
      differently:
        'Facing the qiblah is agreed upon by all four schools. Small differences you may notice are about where to look and how far apart to place the feet.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    takbir: {
      title: 'Opening takbir',
      arabicName: 'تكبيرة الإحرام',
      pose: 'takbir',
      movement: [
        'Raise both hands so the thumbs are level with the earlobes, palms facing the qiblah.',
        'Say “Allahu akbar”, then lower your hands.',
      ],
      recitations: ['takbir'],
      rulings: [
        { part: 'Opening takbir', term: 'Fard', category: 'obligatory' },
        { part: 'Raising the hands', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: ['In the Hanafi school, the opening takbir is commonly classified among the conditions of the prayer.'],
      differently:
        'All schools begin with “Allahu akbar”. Descriptions of how high the hands are raised differ slightly — from shoulder level to the earlobes — because different narrations describe the Prophet’s ﷺ practice.',
      checkAgainst: ['hanafi-nur', 'hanafi-hidayah'],
      reviewStatus: REVIEW.AWAITING,
    },

    standing: {
      title: 'Standing',
      arabicName: 'القيام',
      pose: '@standing',
      movement: [
        'Place your right hand over your left hand.',
        'Rest them below the navel.',
        'Keep your gaze on the place of prostration.',
      ],
      recitations: [],
      rulings: [
        { part: 'Standing (for those able)', term: 'Fard', category: 'obligatory' },
        { part: 'Placing the hands below the navel', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently:
        'Hand position is one of the most visible differences. Maliki practice is commonly to let the hands rest by the sides; Shafi‘is fold them above the navel and below the chest; the Hanbali school records reports about the exact placement. Each is a recognised interpretation.',
      checkAgainst: ['hanafi-nur', 'hanafi-hidayah'],
      reviewStatus: REVIEW.AWAITING,
    },

    opening: {
      title: 'Opening supplication',
      arabicName: 'الثناء',
      pose: '@standing',
      movement: ['Quietly recite the opening supplication (thana’).'],
      recitations: ['istiftah-subhanaka'],
      rulings: [{ part: 'Opening supplication', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently:
        'Shafi‘is commonly recite a different supplication (“Wajjahtu…”). In the Maliki school an opening supplication is not recited in obligatory prayers.',
      checkAgainst: ['hanafi-nur'],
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
      notes: [],
      differently:
        'Shafi‘is treat the basmalah as a verse of al-Fatihah and say it aloud in audible prayers. Maliki practice commonly does not recite it in obligatory prayers.',
      checkAgainst: ['hanafi-nur'],
      variants: {
        laterRakah: {
          title: 'Saying the basmalah',
          movement: ['Quietly say the basmalah before al-Fatihah.', 'The ta‘awwudh is said only in the first rak‘ah.'],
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
      rulings: [{ part: 'Reciting al-Fatihah', term: 'Wajib', category: 'necessary' }],
      notes: [
        'In the Hanafi school, reciting some Qur’an is fard, and reciting al-Fatihah specifically is wajib.',
        'When praying behind an imam, the Hanafi school teaches that the follower listens and does not recite.',
      ],
      differently:
        'Shafi‘is hold that everyone — including the follower behind an imam — must recite al-Fatihah. You may therefore see people near you reciting while the imam recites.',
      checkAgainst: ['hanafi-nur', 'hanafi-hidayah'],
      reviewStatus: REVIEW.AWAITING,
    },

    ameen: {
      title: 'Saying Ameen',
      arabicName: 'التأمين',
      pose: '@standing',
      movement: ['After al-Fatihah, say “Amin” quietly.'],
      recitations: ['ameen'],
      rulings: [{ part: 'Saying Ameen quietly', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently:
        'In the Shafi‘i and Hanbali schools, Ameen is said aloud in prayers where the imam recites aloud, based on narrations they consider stronger on this point.',
      checkAgainst: ['hanafi-nur', 'hanafi-hidayah'],
      reviewStatus: REVIEW.AWAITING,
    },

    surah: {
      title: 'Reciting an additional surah',
      arabicName: 'ضم السورة',
      pose: '@standing',
      movement: ['Recite a short surah, or at least three short verses, after al-Fatihah.'],
      recitations: [],
      surahChoice: true,
      rulings: [{ part: 'Adding a surah in the first two rak‘ahs', term: 'Wajib', category: 'necessary' }],
      notes: [],
      differently:
        'All four schools add a surah in the first two rak‘ahs. Its classification differs — in the other schools it is generally sunnah rather than wajib.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    ruku: {
      title: 'Moving into ruku‘',
      arabicName: 'الركوع',
      pose: 'ruku',
      movement: [
        'Say “Allahu akbar” as you bow.',
        'Hold your knees with your fingers spread.',
        'Keep your back straight and your head level with it.',
      ],
      recitations: ['takbir'],
      rulings: [
        { part: 'Bowing (ruku‘)', term: 'Fard', category: 'obligatory' },
        { part: 'Takbir when moving', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: ['The hands are not raised before ruku‘ in the Hanafi school.'],
      differently:
        'Shafi‘is and Hanbalis raise their hands before going into ruku‘ and when rising from it, based on narrations describing this practice. Hanafis rely on other narrations in which the hands are raised only at the start.',
      checkAgainst: ['hanafi-nur', 'hanafi-hidayah'],
      reviewStatus: REVIEW.AWAITING,
    },

    rukuDhikr: {
      title: 'Recitation in ruku‘',
      arabicName: 'تسبيح الركوع',
      pose: 'ruku',
      movement: ['Stay still in ruku‘ and say the glorification at least three times.'],
      recitations: ['ruku'],
      rulings: [
        { part: 'Glorification in ruku‘', term: 'Sunnah', category: 'sunnah' },
        { part: 'Stillness (tuma’ninah)', term: 'Wajib', category: 'necessary' },
      ],
      notes: [],
      differently:
        'The wording is shared by all schools. In the Hanbali school saying it once is wajib, and other schools classify it as sunnah or recommended.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    rising: {
      title: 'Rising from ruku‘',
      arabicName: 'القومة',
      pose: 'sides',
      movement: [
        'Rise until you stand fully upright, saying “Sami‘allahu liman hamidah”.',
        'Once upright, say “Rabbana lakal-hamd”.',
        'Let your hands rest by your sides and pause briefly.',
      ],
      recitations: ['sami', 'tahmid-lakal'],
      rulings: [
        { part: 'Standing upright with stillness', term: 'Wajib', category: 'necessary' },
        { part: 'The words of praise', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [
        'In congregation, the imam says “Sami‘allahu liman hamidah” and the follower says “Rabbana lakal-hamd”. Someone praying alone says both.',
      ],
      differently:
        'Shafi‘is and Hanbalis raise their hands as they rise. In the Shafi‘i school everyone — imam and follower — says both phrases.',
      checkAgainst: ['hanafi-nur', 'hanafi-hidayah'],
      reviewStatus: REVIEW.AWAITING,
    },

    sujud1: {
      title: 'First sujud',
      arabicName: 'السجدة الأولى',
      pose: 'sujud',
      movement: [
        'Say “Allahu akbar” as you go down.',
        'Place your knees first, then your hands, then your nose and forehead between your hands.',
        'Keep your toes pointing towards the qiblah.',
        'Say the glorification at least three times.',
      ],
      recitations: ['takbir', 'sujud'],
      rulings: [
        { part: 'Prostration', term: 'Fard', category: 'obligatory' },
        { part: 'Glorification in sujud', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently:
        'In the Maliki school the hands are commonly placed on the ground before the knees, based on a different narration.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    jalsa: {
      title: 'Sitting between the two prostrations',
      arabicName: 'الجلسة بين السجدتين',
      pose: 'iftirash',
      movement: [
        'Say “Allahu akbar” and sit up.',
        'Sit on your left foot with your right foot upright, toes towards the qiblah.',
        'Rest your hands on your thighs and pause until still.',
      ],
      recitations: ['takbir'],
      rulings: [{ part: 'Sitting upright with stillness', term: 'Wajib', category: 'necessary' }],
      notes: ['No specific supplication is required here in obligatory prayers in the Hanafi school.'],
      differently:
        'Shafi‘is recommend a supplication asking for forgiveness here, and in the Hanbali school saying “Rabbighfir li” once is wajib.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    sujud2: {
      title: 'Second sujud',
      arabicName: 'السجدة الثانية',
      pose: 'sujud',
      movement: ['Say “Allahu akbar” and prostrate again exactly as before.', 'Say the glorification at least three times.'],
      recitations: ['takbir', 'sujud'],
      rulings: [
        { part: 'Prostration', term: 'Fard', category: 'obligatory' },
        { part: 'Glorification in sujud', term: 'Sunnah', category: 'sunnah' },
      ],
      notes: [],
      differently: 'The two prostrations are agreed upon by all schools.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    nextRakah: {
      title: 'Beginning the next rak‘ah',
      arabicName: 'القيام للركعة التالية',
      pose: '@standing',
      movement: [
        'Say “Allahu akbar” and rise straight up on the balls of your feet, without sitting first.',
        'Fold your hands below the navel again.',
      ],
      recitations: ['takbir'],
      rulings: [{ part: 'Takbir when moving', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently:
        'Shafi‘is sit briefly (the “sitting of rest”) before standing up, and push up from the ground with their hands.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    firstTashahhud: {
      title: 'First tashahhud',
      arabicName: 'التشهد الأول',
      pose: 'iftirash',
      movement: [
        'After the second rak‘ah’s two prostrations, sit on your left foot with your right foot upright.',
        'Rest your hands on your thighs.',
        'Recite the tashahhud as far as “‘abduhu wa rasuluh”, then stand.',
      ],
      recitations: ['tashahhud-ibn-masud'],
      rulings: [
        { part: 'The first sitting', term: 'Wajib', category: 'necessary' },
        { part: 'Reciting the tashahhud', term: 'Wajib', category: 'necessary' },
      ],
      notes: ['How the index finger is used during the tashahhud is awaiting review by a qualified Hanafi teacher.'],
      differently:
        'Each school adopts a different narration of the tashahhud wording. Shafi‘is use the narration of Ibn ‘Abbas and Malikis that of ‘Umar.',
      checkAgainst: ['hanafi-nur', 'hadith-bukhari'],
      reviewStatus: REVIEW.AWAITING,
    },

    standThird: {
      title: 'Standing for the third rak‘ah',
      arabicName: 'القيام للثالثة',
      pose: '@standing',
      movement: [
        'Say “Allahu akbar” and stand up.',
        'Fold your hands below the navel.',
        'In the third and fourth rak‘ahs recite only al-Fatihah.',
      ],
      recitations: ['takbir'],
      rulings: [{ part: 'Takbir when moving', term: 'Sunnah', category: 'sunnah' }],
      notes: ['The hands are not raised here in the Hanafi school.'],
      differently: 'Shafi‘is and Hanbalis raise their hands when standing up after the first tashahhud.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    finalTashahhud: {
      title: 'Final tashahhud',
      arabicName: 'القعدة الأخيرة',
      pose: 'iftirash',
      movement: [
        'After the final prostration, sit on your left foot with your right foot upright.',
        'Rest your hands on your thighs and recite the tashahhud in full.',
      ],
      recitations: ['tashahhud-ibn-masud'],
      rulings: [
        { part: 'Final sitting (for the length of the tashahhud)', term: 'Fard', category: 'obligatory' },
        { part: 'Reciting the tashahhud', term: 'Wajib', category: 'necessary' },
      ],
      notes: ['How the index finger is used during the tashahhud is awaiting review by a qualified Hanafi teacher.'],
      differently:
        'Malikis sit in tawarruk (on the left hip) in every sitting, and Shafi‘is do so in the final sitting. Hanafis sit in iftirash in both.',
      checkAgainst: ['hanafi-nur', 'hanafi-hidayah'],
      reviewStatus: REVIEW.AWAITING,
    },

    salawat: {
      title: 'Salawat upon the Prophet ﷺ',
      arabicName: 'الصلاة على النبي ﷺ',
      pose: 'iftirash',
      movement: ['Remain seated and send prayers upon the Prophet ﷺ.'],
      recitations: ['salawat'],
      rulings: [{ part: 'Salawat in the final sitting', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'In the Shafi‘i and Hanbali schools, sending prayers upon the Prophet ﷺ in the final sitting is an essential part (rukn) of the prayer.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    finalDua: {
      title: 'Final supplication',
      arabicName: 'الدعاء',
      pose: 'iftirash',
      movement: ['Make a short supplication using words from the Qur’an or Sunnah.'],
      recitations: ['dua-atina'],
      rulings: [{ part: 'Supplication before the salam', term: 'Sunnah', category: 'sunnah' }],
      notes: [],
      differently: 'All schools encourage a supplication here. Which supplications are preferred varies.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },

    taslim: {
      title: 'Taslim',
      arabicName: 'التسليم',
      pose: 'taslim',
      movement: [
        'Turn your head to the right and say the salam.',
        'Then turn your head to the left and say it again.',
      ],
      recitations: ['taslim'],
      rulings: [{ part: 'Saying “as-salam”', term: 'Wajib', category: 'necessary' }],
      notes: [],
      differently:
        'In the Maliki school a single salam, “As-salamu ‘alaykum”, is commonly said, turning slightly to the right. Shafi‘is regard the first salam as essential and the second as sunnah.',
      checkAgainst: ['hanafi-nur'],
      reviewStatus: REVIEW.AWAITING,
    },
  },
};
