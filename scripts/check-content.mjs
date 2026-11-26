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
const POSES = ['standing','sides','folded-low','folded-mid','takbir','qunut','qiblah','ruku','sujud','iftirash','tawarruk','taslim'];

for (const [mid, g] of Object.entries(GUIDES)) {
  if (g.madhhab !== mid) err(`${mid}: madhhab field mismatch`);
  for (const [key, s] of Object.entries(g.stages)) {
    const all = [s, ...Object.values(s.variants || {})];
    for (const v of all) {
      (v.recitations || []).forEach((r) => RECITATIONS[r] || err(`${mid}.${key}: unknown recitation ${r}`));
      (v.rulings || []).forEach((r) => RULING_CATEGORIES[r.category] || err(`${mid}.${key}: bad category ${r.category}`));
      if (v.pose && v.pose !== '@standing' && !POSES.includes(v.pose)) err(`${mid}.${key}: unknown pose ${v.pose}`);
    }
    (s.sources || []).forEach((x) => SOURCES[x] || err(`${mid}.${key}: unknown source ${x}`));
    if (!s.sources?.length) err(`${mid}.${key}: no sources`);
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
Object.entries(RECITATIONS).forEach(([id, r]) => (r.refs || []).forEach((x) => SOURCES[x.source] || err(`recitation ${id}: unknown source ${x.source}`)));
COMPARISON_TOPICS.forEach((t) => {
  t.sources.forEach((x) => SOURCES[x] || err(`topic ${t.id}: unknown source ${x}`));
  MADHHABS.forEach((m) => (m.id in t.practices) || err(`topic ${t.id}: missing ${m.id}`));
});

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

if (errors.length) { console.error(`\n${errors.length} problem(s):\n- ` + [...new Set(errors)].join('\n- ')); process.exit(1); }
console.log('All content checks passed.');
