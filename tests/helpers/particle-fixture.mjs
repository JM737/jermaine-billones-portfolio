import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../../dist/assets/js/hero-particles.js', import.meta.url), 'utf8');

function eventTarget(values = {}) {
  const listeners = new Map();
  return Object.assign(values, {
    addEventListener(type, callback) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(callback);
    },
    emit(type, event = {}) { for (const listener of listeners.get(type) || []) listener(event); },
  });
}

export function particleFixture({ size = 440, reducedMotion = false, pixelRatio = 2 } = {}) {
  let width = size;
  let nextFrame = 1;
  let timestamp = 0;
  let resizeCallback;
  let intersectionCallback;
  let path = [];
  let fills = [];
  let paints = 0;
  const frames = new Map();
  const context = {
    fillStyle: '',
    clearRect() { fills = []; paints += 1; },
    setTransform(...values) { this.transform = values; },
    beginPath() { path = []; },
    moveTo() {},
    arc(x, y, radius) { path.push([x, y, radius]); },
    fill() { fills.push({ color: this.fillStyle, dots: path }); },
  };
  const canvas = { width: 0, height: 0, getContext: () => context };
  const stage = eventTarget({ getBoundingClientRect: () => ({ left: 0, top: 0, width, height: width }) });
  const toggle = eventTarget({ hidden: true, attributes: {}, setAttribute(name, value) { this.attributes[name] = value; } });
  const media = eventTarget({ matches: reducedMotion });
  const document = eventTarget({ hidden: false,
    getElementById: () => canvas,
    querySelector: (selector) => selector === '.hero-particles-stage' ? stage : toggle,
  });
  const window = eventTarget({
    devicePixelRatio: pixelRatio,
    matchMedia: () => media,
    requestAnimationFrame(callback) { const id = nextFrame++; frames.set(id, callback); return id; },
    cancelAnimationFrame(id) { frames.delete(id); },
    ResizeObserver: class { constructor(callback) { resizeCallback = callback; } observe() {} },
    IntersectionObserver: class { constructor(callback) { intersectionCallback = callback; } observe() {} },
  });
  runInNewContext(source, { window, document });
  return {
    canvas, context, stage, toggle, media, document, window,
    get fills() { return fills; },
    get paints() { return paints; },
    get pendingFrames() { return frames.size; },
    get dots() { return fills.flatMap((fill) => fill.dots); },
    advance(count = 1, milliseconds = 1000 / 60) {
      for (let i = 0; i < count; i += 1) {
        timestamp += milliseconds;
        const callbacks = [...frames.values()];
        frames.clear();
        for (const callback of callbacks) callback(timestamp);
      }
    },
    resize(value) { width = value; resizeCallback(); },
    intersect(value) { intersectionCallback([{ isIntersecting: value }]); },
  };
}
