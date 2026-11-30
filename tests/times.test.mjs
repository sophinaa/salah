// Prayer-times checks for Scotland, where summer nights are short and times are
// most likely to break. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { timesFor, prayerNow, qiblaBearing, hijriDate, METHODS, HIGH_LAT_RULES, DEFAULT_TIMES, methodFor, asrFor } from '../src/times/compute.js';

const PLACES = [
  { name: 'Dundee', lat: 56.462, lng: -2.9707, tz: 'Europe/London' },
  { name: 'Glasgow', lat: 55.8642, lng: -4.2518, tz: 'Europe/London' },
];
const DAYS = ['2026-06-21T12:00:00Z', '2026-12-21T12:00:00Z'];
const ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];

for (const place of PLACES) {
  for (const day of DAYS) {
    for (const method of ['auto', ...METHODS.map((m) => m.id)]) {
      for (const highLat of HIGH_LAT_RULES.map((r) => r.id)) {
        for (const asr of ['auto', 'standard', 'hanafi']) {
          test(`${place.name} ${day.slice(0, 10)} ${method} ${highLat} asr:${asr}`, () => {
            const t = timesFor(new Date(day), place, { ...DEFAULT_TIMES, method, highLat, asr }, 'shafii');
            for (const id of ORDER) assert.ok(t[id] instanceof Date && !Number.isNaN(t[id].getTime()), `${id} is a valid time`);
            for (let i = 1; i < ORDER.length; i++) assert.ok(t[ORDER[i - 1]] < t[ORDER[i]], `${ORDER[i - 1]} before ${ORDER[i]}`);
          });
        }
      }
    }
  }
}

test('UK places default to the Moonsighting Committee; Asr follows the madhhab', () => {
  assert.equal(methodFor(DEFAULT_TIMES, PLACES[0]), 'MoonsightingCommittee');
  assert.equal(methodFor(DEFAULT_TIMES, { lat: 21.42, lng: 39.83, tz: 'Asia/Riyadh' }), 'MuslimWorldLeague');
  assert.equal(asrFor(DEFAULT_TIMES, 'hanafi'), 'hanafi');
  assert.equal(asrFor(DEFAULT_TIMES, 'maliki'), 'standard');
  assert.equal(asrFor({ ...DEFAULT_TIMES, asr: 'standard' }, 'hanafi'), 'standard');
});

test('Hanafi Asr is later than the standard Asr', () => {
  const day = new Date(DAYS[0]);
  const std = timesFor(day, PLACES[1], { ...DEFAULT_TIMES, asr: 'standard' });
  const han = timesFor(day, PLACES[1], { ...DEFAULT_TIMES, asr: 'hanafi' });
  assert.ok(han.asr > std.asr);
});

test('Adjustments move a single prayer by whole minutes', () => {
  const day = new Date(DAYS[1]);
  const base = timesFor(day, PLACES[0], DEFAULT_TIMES);
  const moved = timesFor(day, PLACES[0], { ...DEFAULT_TIMES, adjust: { ...DEFAULT_TIMES.adjust, isha: 5 } });
  assert.equal((moved.isha - base.isha) / 60000, 5);
  assert.equal(moved.fajr.getTime(), base.fajr.getTime());
});

test('After Isha, the next prayer is tomorrow’s Fajr', () => {
  const late = new Date('2026-12-21T23:30:00Z');
  const n = prayerNow(late, PLACES[0], DEFAULT_TIMES, null);
  assert.equal(n.next, 'fajr');
  assert.ok(n.nextTime > late);
  assert.equal(n.current, 'isha');
});

test('Qibla from Glasgow is roughly south-east (about 119°)', () => {
  const b = qiblaBearing(PLACES[1]);
  assert.ok(b > 110 && b < 130, `bearing ${b}`);
});

test('Hijri date is produced', () => {
  assert.match(hijriDate(new Date(DAYS[0]), 'Europe/London') || '', /\d{4}/);
});
