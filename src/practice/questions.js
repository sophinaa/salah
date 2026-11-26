/**
 * Practice questions, generated ONLY from existing content files.
 * Nothing here adds new religious content: every answer is taken from the
 * selected school's guide data or the comparison data.
 */
import { buildSteps } from '../guide/builder.js';
import { RECITATIONS } from '../data/recitations.js';
import { COMPARISON_TOPICS } from '../data/comparison.js';
import { MADHHABS } from '../data/madhhabs.js';

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── 1. Put the positions in order ────────────────────────
const ORDER_STAGES = ['takbir', 'standing', 'ruku', 'rising', 'sujud1', 'jalsa', 'sujud2', 'finalTashahhud', 'taslim'];

/** Returns positions from the selected school's two-rak‘ah practice, in their true order. */
export function orderItems(madhhab, count = 6) {
  const steps = buildSteps(madhhab, 'practice');
  const items = [];
  for (const key of ORDER_STAGES) {
    const idx = steps.findIndex((s) => s.key === key);
    if (idx >= 0) items.push({ id: key, title: steps[idx].title, pose: steps[idx].pose, index: idx });
  }
  // Keep a random subset, preserving true order, so each round is a little different.
  const keep = new Set(shuffle(items.map((i) => i.id)).slice(0, Math.min(count, items.length)));
  return items.filter((i) => keep.has(i.id));
}

// ── 2. Name the position ────────────────────────────────
export const POSE_NAMES = {
  standing: 'Standing, hands by the sides',
  'folded-low': 'Standing, hands folded below the navel',
  'folded-mid': 'Standing, hands folded above the navel',
  takbir: 'Opening takbir',
  qunut: 'Qunut, hands raised',
  ruku: 'Ruku‘ (bowing)',
  sujud: 'Sujud (prostration)',
  iftirash: 'Sitting: iftirash',
  tawarruk: 'Sitting: tawarruk',
};

export function poseQuestions(count = 6) {
  const ids = Object.keys(POSE_NAMES);
  return shuffle(ids)
    .slice(0, count)
    .map((pose) => ({
      id: pose,
      pose,
      correct: pose,
      options: shuffle([pose, ...shuffle(ids.filter((i) => i !== pose)).slice(0, 3)]).map((id) => ({ id, label: POSE_NAMES[id] })),
    }));
}

// ── 3. Where is this recited? ───────────────────────────
const MOMENTS = {
  opening: 'Straight after the opening takbir',
  taawwudh: 'Just before al-Fatihah',
  fatihah: 'While standing, in every rak‘ah',
  ameen: 'Straight after al-Fatihah',
  rukuDhikr: 'While in ruku‘',
  rising: 'When rising from ruku‘',
  sujud1: 'While in sujud',
  sujud2: 'While in sujud',
  jalsa: 'Sitting between the two prostrations',
  firstTashahhud: 'While sitting for the tashahhud',
  finalTashahhud: 'While sitting for the tashahhud',
  salawat: 'In the final sitting, after the tashahhud',
  finalDua: 'In the final sitting, just before the salam',
  taslim: 'To end the prayer',
  qunutFajr: 'During qunut in Fajr',
};

export function recitationQuestions(madhhab, count = 6) {
  const steps = ['practice', 'fajr', 'dhuhr'].flatMap((p) => buildSteps(madhhab, p));
  const where = new Map(); // recitation id → Set of moments
  for (const s of steps) {
    if (!MOMENTS[s.key]) continue;
    for (const r of s.recitations || []) {
      if (r === 'takbir' || !RECITATIONS[r]?.lines) continue; // takbir is said at almost every movement
      if (!where.has(r)) where.set(r, new Set());
      where.get(r).add(MOMENTS[s.key]);
    }
  }
  const allMoments = [...new Set([...where.values()].flatMap((s) => [...s]))];
  return shuffle([...where.entries()].filter(([, set]) => set.size === 1))
    .slice(0, count)
    .map(([id, set]) => {
      const correct = [...set][0];
      const others = shuffle(allMoments.filter((m) => m !== correct)).slice(0, 3);
      return {
        id,
        recitation: RECITATIONS[id],
        correct,
        options: shuffle([correct, ...others]).map((m) => ({ id: m, label: m })),
      };
    });
}

// ── 4. Know the differences ─────────────────────────────
/** Statements that belong to exactly one school (shared or cross-referencing wording is skipped). */
export function differenceQuestions(count = 6) {
  const qs = [];
  for (const t of COMPARISON_TOPICS) {
    const entries = Object.entries(t.practices).filter(([, text]) => text && !/^Similar to/i.test(text));
    for (const [school, text] of entries) {
      const sameText = Object.values(t.practices).filter((x) => x === text).length;
      if (sameText === 1) qs.push({ id: `${t.id}:${school}`, topic: t, text, correct: school });
    }
  }
  return shuffle(qs)
    .slice(0, count)
    .map((q) => ({ ...q, options: MADHHABS.map((m) => ({ id: m.id, label: m.name })) }));
}
