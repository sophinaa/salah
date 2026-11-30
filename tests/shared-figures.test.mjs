import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSteps } from '../src/guide/builder.js';
import { buildSharedSteps } from '../src/guide/shared.js';
import { SPRITES } from '../src/sprites/sprites.js';

for (const prayer of ['practice', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha']) {
  test(`${prayer}: every shared step has one illustration and preserves shared posture agreement`, () => {
    for (const step of buildSharedSteps(prayer)) {
      assert.ok(SPRITES[step.illustrationPose], `${step.uid}: illustration exists`);
      assert.equal(step.illustrationPose, step.pose ?? buildSteps('hanafi', prayer).find((s) => s.uid === step.uid).pose);
      if (step.pose) {
        for (const school of ['hanafi', 'hanbali', 'maliki', 'shafii']) {
          assert.equal(step.pose, buildSteps(school, prayer).find((s) => s.uid === step.uid).pose);
        }
      }
    }
  });
}
