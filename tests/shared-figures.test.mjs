import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSteps } from '../src/guide/builder.js';
import { buildSharedSteps } from '../src/guide/shared.js';
import { SPRITES } from '../src/sprites/sprites.js';

for (const prayer of ['practice', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha']) {
  test(`${prayer}: every shared step has illustrations matching all four school guides`, () => {
    for (const step of buildSharedSteps(prayer)) {
      assert.ok(step.poseVariants.length);
      const schools = step.poseVariants.flatMap((v) => v.schools);
      assert.deepEqual(schools.sort(), ['hanafi', 'hanbali', 'maliki', 'shafii']);
      for (const variant of step.poseVariants) {
        assert.ok(SPRITES[variant.pose], `${step.uid}: sprite exists`);
        for (const school of variant.schools) {
          assert.equal(variant.pose, buildSteps(school, prayer).find((s) => s.uid === step.uid).pose);
        }
      }
    }
  });
}
