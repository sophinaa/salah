/**
 * Prayer times, qibla and the Hijri date, all calculated on the device with the
 * `adhan` package. No network requests. Pure JS (no React), so it is unit-tested
 * in tests/times.test.mjs.
 */
import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes, Qibla } from 'adhan';

export const PRAYER_NAMES = [
  { id: 'fajr', label: 'Fajr' },
  { id: 'sunrise', label: 'Sunrise' },
  { id: 'dhuhr', label: 'Dhuhr' },
  { id: 'asr', label: 'Asr' },
  { id: 'maghrib', label: 'Maghrib' },
  { id: 'isha', label: 'Isha' },
];
/** The five prayers (sunrise is shown for reference but is not a prayer). */
export const FIVE = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

export const METHODS = [
  { id: 'MoonsightingCommittee', label: 'Moonsighting Committee (common in the UK)' },
  { id: 'MuslimWorldLeague', label: 'Muslim World League' },
  { id: 'NorthAmerica', label: 'ISNA (North America)' },
  { id: 'Egyptian', label: 'Egyptian General Authority of Survey' },
  { id: 'Karachi', label: 'University of Islamic Sciences, Karachi' },
  { id: 'UmmAlQura', label: 'Umm al-Qura, Makkah' },
  { id: 'Turkey', label: 'Diyanet, Turkey' },
];
export const HIGH_LAT_RULES = [
  { id: 'auto', label: 'Recommended for your location' },
  { id: 'MiddleOfTheNight', label: 'Middle of the night' },
  { id: 'SeventhOfTheNight', label: 'Seventh of the night' },
  { id: 'TwilightAngle', label: 'Twilight angle' },
];

export const DEFAULT_TIMES = {
  method: 'auto', // 'auto' = Moonsighting Committee in the UK, Muslim World League elsewhere
  asr: 'auto', // 'auto' (from your madhhab) | 'standard' | 'hanafi'
  highLat: 'auto',
  adjust: { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 },
};

/** Roughly the UK and Ireland's land area, plus the UK time zone. */
export const inUK = (place) => place?.tz === 'Europe/London' || (place && place.lat > 49.8 && place.lat < 61 && place.lng > -8.7 && place.lng < 2);

export const methodFor = (settings, place) => (settings.method === 'auto' ? (inUK(place) ? 'MoonsightingCommittee' : 'MuslimWorldLeague') : settings.method);
/** Asr follows the chosen madhhab unless overridden: Hanafi → Hanafi Asr, others → standard. */
export const asrFor = (settings, madhhab) => (settings.asr === 'auto' ? (madhhab === 'hanafi' ? 'hanafi' : 'standard') : settings.asr);

export function paramsFor(settings, place, madhhab) {
  const coords = new Coordinates(place.lat, place.lng);
  const params = CalculationMethod[methodFor(settings, place)]();
  params.madhab = asrFor(settings, madhhab) === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  params.highLatitudeRule = settings.highLat === 'auto' ? HighLatitudeRule.recommended(coords) : HighLatitudeRule[settings.highLat];
  params.adjustments = { ...DEFAULT_TIMES.adjust, ...(settings.adjust || {}) };
  return { coords, params };
}

/** The calendar date (year, month, day) it currently is in the place's time zone. */
function localDay(date, tz) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date);
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return new Date(get('year'), get('month') - 1, get('day'));
}

/** Today's times (as Date objects) at a place, for the day it is there on `date`. */
export function timesFor(date, place, settings = DEFAULT_TIMES, madhhab = null) {
  const { coords, params } = paramsFor(settings, place, madhhab);
  const t = new PrayerTimes(coords, place.tz ? localDay(date, place.tz) : date, params);
  return Object.fromEntries(PRAYER_NAMES.map((p) => [p.id, t[p.id]]));
}

/** The prayer in progress (or null before Fajr) and the next one, with its time. */
export function prayerNow(now, place, settings, madhhab) {
  const today = timesFor(now, place, settings, madhhab);
  const passed = FIVE.filter((id) => today[id] <= now);
  const current = passed.at(-1) ?? null;
  const upcoming = FIVE.find((id) => today[id] > now);
  if (upcoming) return { current, next: upcoming, nextTime: today[upcoming], today };
  const tomorrow = timesFor(new Date(now.getTime() + 24 * 3600e3), place, settings, madhhab);
  return { current, next: 'fajr', nextTime: tomorrow.fajr, today };
}

export const qiblaBearing = (place) => Qibla(new Coordinates(place.lat, place.lng));

export const formatTime = (date, tz) =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz || undefined }).format(date);

/** "1h 12m" or "8m" until a time. */
export function untilText(from, to) {
  const mins = Math.max(0, Math.round((to - from) / 60000));
  const h = Math.floor(mins / 60), m = mins % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

/** The Hijri date by the Umm al-Qura calendar (may differ by a day from local sighting). */
export function hijriDate(date, tz) {
  try {
    return new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', timeZone: tz || undefined }).format(date);
  } catch {
    return null;
  }
}
