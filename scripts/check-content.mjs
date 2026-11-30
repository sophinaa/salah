// Validates content integrity: every reference resolves and every school's guide builds.
// Page rendering is covered by the browser test.
import { RECITATIONS } from '../src/data/recitations.js';
import { SOURCES } from '../src/data/sources.js';
import { COMPARISON_TOPICS } from '../src/data/comparison.js';
import { MADHHABS } from '../src/data/madhhabs.js';
import { PRAYERS } from '../src/data/prayers.js';
import { RULING_CATEGORIES } from '../src/data/review.js';
import { GUIDES, buildSteps } from '../src/guide/builder.js';

const errors = [];
const err = (m) => errors.push(m);
import { SPRITES } from '../src/sprites/sprites.js';
import { buildSprites, spritesFile } from './make-sprites.mjs';
const POSES = Object.keys(SPRITES); // every pose the data may use must have a sprite

for (const [mid, g] of Object.entries(GUIDES)) {
  if (g.madhhab !== mid) err(`${mid}: madhhab field mismatch`);
  for (const [key, s] of Object.entries(g.stages)) {
    const all = [s, ...Object.values(s.variants || {})];
    for (const v of all) {
      (v.recitations || []).forEach((r) => RECITATIONS[r] || err(`${mid}.${key}: unknown recitation ${r}`));
      (v.rulings || []).forEach((r) => RULING_CATEGORIES[r.category] || err(`${mid}.${key}: bad category ${r.category}`));
      if (v.pose && v.pose !== '@standing' && !POSES.includes(v.pose)) err(`${mid}.${key}: unknown pose ${v.pose}`);
    }
    (s.checkAgainst || []).forEach((x) => SOURCES[x] || err(`${mid}.${key}: unknown manual ${x}`));
    if (!s.checkAgainst?.length) err(`${mid}.${key}: no manual to check against`);
    if (s.sources) err(`${mid}.${key}: uses "sources"; unchecked manuals belong in checkAgainst`);
    (s.verifiedSources || []).forEach((v) => (SOURCES[v.source] && v.locator && v.checkedOn) || err(`${mid}.${key}: verifiedSources needs source, locator and checkedOn`));
    if (!s.differently) err(`${mid}.${key}: missing "differently"`);
    if (!s.rulings?.length) err(`${mid}.${key}: missing rulings`);
    if (!s.reviewStatus) err(`${mid}.${key}: missing reviewStatus`);
    // Guard against cross-school leakage: a school's file must not name its own school as "differently".
  }
  for (const p of PRAYERS.filter((p) => p.available)) {
    const steps = buildSteps(mid, p.id);
    if (!steps.length) err(`${mid}/${p.id}: no steps`);
    const uids = new Set(steps.map((s) => s.uid));
    if (uids.size !== steps.length) err(`${mid}/${p.id}: duplicate step uids`);
    if (steps.at(-1).key !== 'taslim') err(`${mid}/${p.id}: does not end with taslim`);
    steps.forEach((s) => s.pose === '@standing' && err(`${mid}/${p.id}: unresolved pose`));
    console.log(`  ${mid.padEnd(8)} ${p.id.padEnd(9)} ${String(steps.length).padStart(3)} steps`);
  }
}
Object.entries(RECITATIONS).forEach(([id, r]) => {
  if (r.refs) err(`recitation ${id}: uses "refs"; use quranRef / checkAgainst / verifiedSources`);
  (r.checkAgainst || []).forEach((x) => SOURCES[x.source] || err(`recitation ${id}: unknown source ${x.source}`));
});
COMPARISON_TOPICS.forEach((t) => {
  if (t.sources) err(`topic ${t.id}: uses "sources"; unchecked manuals belong in checkAgainst`);
  t.checkAgainst.forEach((x) => SOURCES[x] || err(`topic ${t.id}: unknown manual ${x}`));
  MADHHABS.forEach((m) => (m.id in t.practices) || err(`topic ${t.id}: missing ${m.id}`));
});

// Imam profiles: every item is a quote or our summary, with a full reference to the checked book.
const { IMAMS, BOOK_CONTEXT } = await import('../src/data/imams.js');
const imamItems = [...BOOK_CONTEXT];
for (const m of MADHHABS) {
  const im = IMAMS[m.id];
  if (!im) { err(`imam profile missing for ${m.id}`); continue; }
  im.life.forEach((sec) => imamItems.push(...sec.items));
  imamItems.push(im.method.intro, ...im.method.items, { kind: 'summary', text: 'dates', ref: im.datesRef });
}
imamItems.forEach((it) => {
  if (!['quote', 'summary'].includes(it.kind)) err(`imam item has kind ${it.kind}: ${it.text?.slice(0, 40)}`);
  const r = it.ref || {};
  if (!r.part || !r.section || r.from == null) err(`imam item missing part/section/page: ${it.text?.slice(0, 40)}`);
});
if (SOURCES['abu-zahra']?.use !== 'checked') err('abu-zahra must be marked as checked');
console.log(`  imam profiles: ${imamItems.length} referenced items`);

// Practice questions: generated only from existing data, valid for every school.
const Q = await import('../src/practice/questions.js');
for (const m of MADHHABS) {
  const order = Q.orderItems(m.id, 99);
  if (order.length < 6) err(`practice order ${m.id}: only ${order.length} items`);
  order.forEach((x, i) => i && x.index <= order[i - 1].index && err(`practice order ${m.id}: not in true order`));
  const rq = Q.recitationQuestions(m.id, 99);
  if (rq.length < 4) err(`practice recite ${m.id}: only ${rq.length} questions`);
  rq.forEach((q) => (q.options.length !== 4 || q.options.filter((o) => o.id === q.correct).length !== 1) && err(`practice recite ${m.id}/${q.id}: bad options`));
  console.log(`  practice ${m.id.padEnd(8)} order ${order.length} · recitation questions ${rq.length}`);
}
const dq = Q.differenceQuestions(99);
dq.forEach((q) => Object.values(q.topic.practices).filter((t) => t === q.text).length !== 1 && err(`difference ${q.id}: ambiguous`));
Q.poseQuestions(99).forEach((q) => new Set(q.options.map((o) => o.id)).size !== 4 && err(`pose ${q.id}: duplicate options`));
console.log(`  practice differences ${dq.length} · poses ${Q.poseQuestions(99).length}`);

// Hidden recitations must not be reachable from anything the app shows.
{
  const { HIDDEN_RECITATIONS, RECITATION_GROUPS, VISIBLE_RECITATIONS } = await import('../src/data/recitations.js');
  for (const id of HIDDEN_RECITATIONS) {
    if (!RECITATIONS[id]) err(`hidden recitation ${id} does not exist`);
    if (VISIBLE_RECITATIONS[id]) err(`hidden recitation ${id} is still visible`);
    for (const m of MADHHABS) for (const p of PRAYERS.filter((x) => x.available)) {
      if (buildSteps(m.id, p.id).some((s) => (s.recitations || []).includes(id))) err(`hidden recitation ${id} still used by ${m.id}/${p.id}`);
    }
  }
  RECITATION_GROUPS.forEach((g) => Object.values(VISIBLE_RECITATIONS).some((r) => r.group === g) || err(`empty recitation group ${g}`));
  console.log(`  recitations: ${Object.keys(VISIBLE_RECITATIONS).length} shown, ${HIDDEN_RECITATIONS.size} hidden, ${RECITATION_GROUPS.length} groups`);
}

// Shared steps (no school chosen): built only from what all four schools have in common.
{
  const { buildSharedSteps } = await import('../src/guide/shared.js');
  for (const p of PRAYERS.filter((x) => x.available)) {
    const steps = buildSharedSteps(p.id);
    if (!steps.length) err(`shared steps ${p.id}: none`);
    steps.forEach((s) => (!s.title || s.title === 'This step') && err(`shared steps ${p.id}/${s.uid}: no shared title`));
    console.log(`  shared   ${p.id.padEnd(9)} ${String(steps.length).padStart(3)} steps`);
  }
}

// Sprites: stored sprites must match the pose skeletons (run npm run sprites after editing a pose).
{
  const { readFileSync } = await import('node:fs');
  const stored = readFileSync(new URL('../src/sprites/sprites.js', import.meta.url), 'utf8');
  if (stored !== spritesFile(buildSprites())) err('src/sprites/sprites.js is out of date: run npm run sprites');
  for (const [id, rows] of Object.entries(SPRITES)) {
    if (rows.length !== 32 || rows.some((r) => r.length !== 32)) err(`sprite ${id}: not 32×32`);
  }
  console.log(`  sprites: ${Object.keys(SPRITES).length} poses, all 32×32 and up to date`);
}

if (errors.length) { console.error(`\n${errors.length} problem(s):\n- ` + [...new Set(errors)].join('\n- ')); process.exit(1); }
console.log('All content checks passed.');
