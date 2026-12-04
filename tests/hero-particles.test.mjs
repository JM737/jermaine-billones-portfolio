import test from 'node:test';
import assert from 'node:assert/strict';
import { particleFixture } from './helpers/particle-fixture.mjs';

function assertInside(fixture, size) {
  for (const dot of fixture.dots) {
    assert.ok(dot.every(Number.isFinite));
    const [x, y, radius] = dot;
    assert.ok(radius > 0 && x - radius > 0 && y - radius > 0);
    assert.ok(x + radius < size && y + radius < size, 'A particle is clipped');
  }
}

test('particle surface renders finite colored dots on a transparent canvas', () => {
  const fixture = particleFixture();
  assert.ok(fixture.dots.length > 3500 && fixture.dots.length < 5000);
  assert.ok(new Set(fixture.fills.map(({ color }) => color)).size > 20);
  assert.equal(fixture.canvas.width, 880);
  assert.equal(fixture.canvas.height, 880);
  assertInside(fixture, 440);
  fixture.advance(120);
  assertInside(fixture, 440);
});

test('reduced motion freezes the surface and pointer response', () => {
  const fixture = particleFixture();
  fixture.advance(30);
  fixture.media.matches = !fixture.media.matches;
  fixture.media.emit('change');
  const still = JSON.stringify(fixture.fills);
  assert.equal(fixture.pendingFrames, 0);
  fixture.stage.emit('pointermove', { clientX: 380, clientY: 100 });
  fixture.advance(30);
  assert.equal(JSON.stringify(fixture.fills), still);
  fixture.media.matches = !fixture.media.matches;
  fixture.media.emit('change');
  fixture.advance(30);
  assert.notEqual(JSON.stringify(fixture.fills), still);
});

test('reduced motion starts static and responds to preference changes', () => {
  const fixture = particleFixture({ reducedMotion: true });
  assert.ok(fixture.dots.length > 0);
  assert.equal(fixture.pendingFrames, 0);
  fixture.media.matches = !fixture.media.matches;
  fixture.media.emit('change');
  assert.equal(fixture.pendingFrames, 1);
  fixture.media.matches = true;
  fixture.media.emit('change');
  assert.equal(fixture.pendingFrames, 0);
});

test('hidden and off-screen surfaces stop rendering while respecting reduced motion', () => {
  const fixture = particleFixture();
  fixture.intersect(false);
  assert.equal(fixture.pendingFrames, 0);
  fixture.intersect(true);
  assert.equal(fixture.pendingFrames, 1);
  fixture.document.hidden = true;
  fixture.document.emit('visibilitychange');
  assert.equal(fixture.pendingFrames, 0);
  fixture.document.hidden = false;
  fixture.document.emit('visibilitychange');
  fixture.media.matches = !fixture.media.matches;
  fixture.media.emit('change');
  fixture.intersect(false);
  fixture.intersect(true);
  assert.equal(fixture.pendingFrames, 0);
});

test('the pointer changes the geometry at the same animation time', () => {
  const idle = particleFixture();
  const interactive = particleFixture();
  interactive.stage.emit('pointermove', { clientX: 350, clientY: 120 });
  idle.advance(60);
  interactive.advance(60);
  assert.notEqual(JSON.stringify(interactive.fills), JSON.stringify(idle.fills));
  assertInside(interactive, 440);
});

test('mobile resizing reduces the point count while preserving square proportions', () => {
  const fixture = particleFixture({ pixelRatio: 3 });
  const desktopCount = fixture.dots.length;
  fixture.resize(280);
  assert.ok(fixture.dots.length < desktopCount);
  assert.equal(fixture.canvas.width, 560);
  assert.equal(fixture.canvas.height, 560);
  assertInside(fixture, 280);
});

test('paint work is capped and page restoration creates only one animation loop', () => {
  const fixture = particleFixture();
  fixture.advance(120);
  assert.ok(fixture.paints <= 62);
  fixture.window.emit('pagehide');
  assert.equal(fixture.pendingFrames, 0);
  fixture.window.emit('pageshow');
  fixture.window.emit('pageshow');
  assert.equal(fixture.pendingFrames, 1);
});
