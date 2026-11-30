import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compassHeading } from '../src/times/compass.js';

test('iOS north heading and landscape adjustment', () => {
  assert.equal(compassHeading({ webkitCompassHeading: 0 }), 0);
  assert.equal(compassHeading({ webkitCompassHeading: 350 }, 90), 80);
  assert.equal(compassHeading({ webkitCompassHeading: 90, webkitCompassAccuracy: -1 }), null);
});
test('absolute Android heading and invalid readings', () => {
  assert.equal(compassHeading({ absolute: true, alpha: 90 }), 270);
  assert.equal(compassHeading({ type: 'deviceorientationabsolute', alpha: 0 }), 0);
  assert.equal(compassHeading({ absolute: false, alpha: 90 }), null);
  assert.equal(compassHeading({ absolute: true, alpha: null }), null);
  assert.equal(compassHeading({ absolute: true, alpha: NaN }), null);
});
