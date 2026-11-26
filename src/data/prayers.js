/**
 * Prayers the guide can walk through.
 * `audible`: rak‘ahs in which the imam recites al-Fatihah and the surah aloud.
 */
export const PRAYERS = [
  {
    id: 'practice',
    name: 'Two-rak‘ah practice',
    arabic: 'تدريب',
    rakahs: 2,
    audible: [],
    available: true,
    description: 'A gentle walk-through with the shape of a two-rak‘ah prayer. The best place to start.',
  },
  { id: 'fajr', name: 'Fajr', arabic: 'الفجر', rakahs: 2, audible: [1, 2], available: true, description: '2 obligatory rak‘ahs' },
  { id: 'dhuhr', name: 'Dhuhr', arabic: 'الظهر', rakahs: 4, audible: [], available: true, description: '4 obligatory rak‘ahs' },
  { id: 'asr', name: '‘Asr', arabic: 'العصر', rakahs: 4, audible: [], available: true, description: '4 obligatory rak‘ahs' },
  { id: 'maghrib', name: 'Maghrib', arabic: 'المغرب', rakahs: 3, audible: [1, 2], available: true, description: '3 obligatory rak‘ahs' },
  { id: 'isha', name: '‘Isha', arabic: 'العشاء', rakahs: 4, audible: [1, 2], available: true, description: '4 obligatory rak‘ahs' },
  {
    id: 'witr',
    name: 'Witr',
    arabic: 'الوتر',
    rakahs: null,
    audible: [],
    available: false,
    description: 'Formats differ between the schools.',
    unavailableReason:
      'Witr is prayed in different formats in each school (see “Compare Prayer”). A step-by-step Witr guide will be added once it has been checked by a qualified teacher from each school.',
  },
];

export const PRAYER_BY_ID = Object.fromEntries(PRAYERS.map((p) => [p.id, p]));
