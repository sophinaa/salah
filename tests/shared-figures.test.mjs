import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSteps } from '../src/guide/builder.js';
import { buildSharedSteps, schoolStepNumber } from '../src/guide/shared.js';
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

test('choosing any school preserves the shared step identity for every prayer', () => {
  for (const prayer of ['practice', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha']) {
    for (const school of ['hanafi', 'maliki', 'shafii', 'hanbali']) {
      const tailored = buildSteps(school, prayer);
      for (const shared of buildSharedSteps(prayer)) {
        const n = schoolStepNumber(school, prayer, shared.uid);
        assert.equal(tailored[n - 1].uid, shared.uid);
        assert.ok(tailored[n - 1].movement.length);
        assert.ok(SPRITES[tailored[n - 1].pose]);
      }
    }
  }
});
