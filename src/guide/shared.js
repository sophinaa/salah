/**
 * The shared steps: a walk through a prayer for someone who does not yet know their
 * madhhab. Built only from the four schools' own data, with nothing new written:
 *  - a step is included only if all four schools have it;
 *  - its title, Arabic name, figure and recitations are shown only where all four
 *    schools have exactly the same; a representative illustration shows differing postures. The page offers to
 *    choose a school.
 * No instructions or rulings are shown, because those exist only per school.
 */
import { buildSteps } from './builder.js';

const SCHOOLS = ['hanafi', 'maliki', 'shafii', 'hanbali'];
const STANDING = new Set(['standing', 'sides', 'folded-low', 'folded-mid', 'takbir', 'qunut', 'qiblah']);

/** For the few steps whose title differs between schools: where the step comes in the prayer. */
const PLACE_IN_PRAYER = { taawwudh: 'Before al-Fatihah' };

const sameIn = (list, pick) => {
  const vals = list.map((s) => JSON.stringify(pick(s) ?? null));
  return vals.every((v) => v === vals[0]) ? pick(list[0]) : undefined;
};

export function buildSharedSteps(prayerId) {
  const all = SCHOOLS.map((m) => buildSteps(m, prayerId));
  if (all.some((s) => !s.length)) return [];
  return all[0]
    .filter((s) => all.every((list) => list.some((x) => x.uid === s.uid)))
    .map((s) => {
      const versions = all.map((list) => list.find((x) => x.uid === s.uid));
      const pose = sameIn(versions, (v) => v.pose);
      const recitations = sameIn(versions, (v) => v.recitations || []);
      const surahChoice = sameIn(versions, (v) => !!v.surahChoice);
      return {
        uid: s.uid,
        key: s.key,
        rakah: s.rakah,
        title: sameIn(versions, (v) => v.title) ?? PLACE_IN_PRAYER[s.key] ?? 'This step',
        arabicName: sameIn(versions, (v) => v.arabicName) ?? null,
        pose: pose ?? null,
        // Use the existing character for a representative posture, without changing
        // whether the schools agree on the detailed pose.
        illustrationPose: pose ?? s.pose,
        // what kind of difference there is, when the position differs between schools
        poseDiffers: pose ? null : versions.every((v) => STANDING.has(v.pose)) ? 'hands' : 'sitting',
        recitations: recitations ?? null, // null = the words differ between schools
        surahChoice: !!surahChoice,
        reviewStatus: versions.every((v) => v.reviewStatus === 'reviewed') ? 'reviewed' : 'awaiting-review',
      };
    });
}

/** Match the current shared step by identity, since school step counts can differ. */
export function schoolStepNumber(madhhab, prayerId, uid) {
  const index = buildSteps(madhhab, prayerId).findIndex((step) => step.uid === uid);
  return index < 0 ? 1 : index + 1;
}
