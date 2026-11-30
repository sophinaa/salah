/**
 * Composes the ordered list of steps for a prayer from ONE madhhab's data file.
 * It never reads another school's file, so rulings cannot be mixed.
 */
import hanafi from '../data/guides/hanafi.js';
import maliki from '../data/guides/maliki.js';
import shafii from '../data/guides/shafii.js';
import hanbali from '../data/guides/hanbali.js';
import { PRAYER_BY_ID } from '../data/prayers.js';

export const GUIDES = { hanafi, maliki, shafii, hanbali };

function resolve(guide, key, ctx) {
  const base = guide.stages[key];
  if (!base) return null;
  let s = { ...base };
  const v = base.variants || {};
  if (ctx.rakah > 1 && v.laterRakah) s = { ...s, ...v.laterRakah };
  if (ctx.total === 2 && v.twoRakah) s = { ...s, ...v.twoRakah };
  if (ctx.rakah && !ctx.audible && v.quiet) s = { ...s, ...v.quiet };
  if (s.pose === '@standing') s.pose = guide.standingPose;
  delete s.variants;
  return s;
}

const READING_STAGES = new Set(['fatihah', 'surah']);

/**
 * Stages kept in the school files but not shown in the prayer guide.
 * The guide is for absolute beginners, so the opening supplication (and each school's
 * note about it) is left out of the step-by-step prayer. Its recitations are still on the
 * Recite page. Remove a key from this set to show that stage again.
 */
export const HIDDEN_STAGES = new Set(['opening']);

export function buildSteps(madhhabId, prayerId) {
  const guide = GUIDES[madhhabId];
  const prayer = PRAYER_BY_ID[prayerId];
  if (!guide || !prayer || !prayer.available) return [];

  const n = prayer.rakahs;
  const steps = [];
  const add = (key, rakah = 0) => {
    const ctx = { rakah, total: n, audible: prayer.audible.includes(rakah), prayer: prayer.id };
    if (HIDDEN_STAGES.has(key)) return;
    const s = resolve(guide, key, ctx);
    if (!s) return;
    const contextNotes = [];
    if (rakah >= 3 && key === 'fatihah') contextNotes.push('In the third and fourth rak‘ahs, only al-Fatihah is recited.');
    if (READING_STAGES.has(key) && prayer.id !== 'practice') {
      contextNotes.push(
        ctx.audible
          ? 'This is an audible rak‘ah: in congregation the imam recites aloud. The rulings for someone praying alone differ between and within the schools. Awaiting scholarly review.'
          : 'This is a quiet rak‘ah: the recitation is said quietly.'
      );
    }
    steps.push({ ...s, key, rakah, uid: `${key}${rakah ? `-r${rakah}` : ''}`, contextNotes });
  };

  ['intention', 'qiblah', 'takbir', 'standing'].forEach((k) => add(k));

  const qunut = guide.stages.qunutFajr;
  const hasQunut = prayer.id === 'fajr' && qunut;

  for (let r = 1; r <= n; r++) {
    if (r === 1) add('opening', r);
    add('taawwudh', r);
    add('fatihah', r);
    add('ameen', r);
    if (r <= 2) add('surah', r);
    if (hasQunut && r === 2 && qunut.position === 'before-ruku') add('qunutFajr', r);
    add('ruku', r);
    add('rukuDhikr', r);
    add('rising', r);
    if (hasQunut && r === 2 && qunut.position === 'after-rising') add('qunutFajr', r);
    add('sujud1', r);
    add('jalsa', r);
    add('sujud2', r);
    if (r === 2 && n > 2) {
      add('firstTashahhud', r);
      add('standThird', r);
    } else if (r === n) {
      ['finalTashahhud', 'salawat', 'finalDua', 'taslim'].forEach((k) => add(k, r));
    } else {
      add('nextRakah', r);
    }
  }
  return steps;
}
