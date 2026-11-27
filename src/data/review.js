/**
 * Review-status vocabulary used across every content file.
 *
 * Nothing on this site has yet been checked by a qualified scholar, so every
 * record currently carries AWAITING. When a reviewer signs off on a record,
 * change its `reviewStatus` to REVIEWED and add `reviewedBy` (an id from
 * data/reviewers.js) and `reviewedOn` (ISO date).
 */
export const REVIEW = {
  AWAITING: 'awaiting-review',
  REVIEWED: 'reviewed',
};

export const REVIEW_LABELS = {
  'awaiting-review': 'Awaiting scholarly review',
  reviewed: 'Reviewed',
};

/**
 * Source verification is a separate check from scholarly review.
 *  - Source verification: the wording was compared with a specific book.
 *  - Scholarly review: a qualified teacher has approved it.
 * Something can pass the first and still be waiting for the second.
 *
 * A ruling counts as source-checked only if it carries `verifiedSources`:
 *   [{ source: <id in sources.js>, locator: 'chapter / page', checkedOn: 'YYYY-MM-DD' }]
 * `checkAgainst` lists the manuals it is still waiting to be checked against.
 * Those are never shown as its sources.
 */
export const SOURCE_STATUS = {
  PENDING: 'awaiting-source',
  CHECKED: 'source-checked',
};

export const SOURCE_LABELS = {
  'awaiting-source': 'Awaiting source verification',
  'source-checked': 'Checked against source',
};

export const sourceStatusOf = (item) => (item?.verifiedSources?.length ? SOURCE_STATUS.CHECKED : SOURCE_STATUS.PENDING);

/**
 * Ruling categories. Each madhhab uses its own technical terms (`term` on each
 * ruling), but they are mapped to one of these broad categories so the UI can
 * colour-code them consistently.
 */
export const RULING_CATEGORIES = {
  condition: { label: 'Condition of validity', short: 'Condition' },
  obligatory: { label: 'Obligatory', short: 'Obligatory' },
  necessary: { label: 'Necessary', short: 'Necessary' },
  sunnah: { label: 'Sunnah', short: 'Sunnah' },
  recommended: { label: 'Recommended', short: 'Recommended' },
  'not-practised': { label: 'Not part of this school’s practice', short: 'Not practised' },
  mixed: { label: 'Classified differently within the school', short: 'Differs within school' },
};
