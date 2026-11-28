import test from 'node:test';
import assert from 'node:assert/strict';
import { densityForViewport, shouldAnimate } from '../dist/assets/js/network-background.js';

test('network density scales down on mobile and stays capped on wide screens', () => {
  assert.ok(densityForViewport(390) < densityForViewport(1440));
  assert.equal(densityForViewport(4000), densityForViewport(1920));
});

test('network animation respects motion preferences and page visibility', () => {
  assert.equal(shouldAnimate(true, 'visible'), false);
  assert.equal(shouldAnimate(false, 'hidden'), false);
  assert.equal(shouldAnimate(false, 'visible'), true);
});
