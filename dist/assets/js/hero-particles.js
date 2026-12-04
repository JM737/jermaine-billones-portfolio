(() => {
  const canvas = document.getElementById('hero-particles');
  const stage = document.querySelector('.hero-particles-stage');
  const toggle = document.querySelector('[data-particles-toggle]');
  if (!canvas || !stage || !toggle) return;
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) {
    stage.closest('.hero-visual').hidden = true;
    stage.closest('.hero').classList.add('hero--text-only');
    return;
  }

  const TAU = Math.PI * 2;
  const COLOR_BANDS = 18;
  const DEPTH_BANDS = 9;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const pointer = { x: 0, y: 0, strength: 0, targetX: 0, targetY: 0, targetStrength: 0 };
  const buckets = Array.from({ length: COLOR_BANDS * DEPTH_BANDS }, () => []);
  const stops = [[42, 132, 250], [43, 210, 239], [103, 172, 252], [155, 91, 238]];
  const colors = Array.from({ length: COLOR_BANDS }, (_, index) => {
    const position = index / (COLOR_BANDS - 1) * (stops.length - 1);
    const start = Math.min(Math.floor(position), stops.length - 2);
    const amount = position - start;
    return stops[start].map((channel, i) => Math.round(channel + (stops[start + 1][i] - channel) * amount)).join(',');
  });

  let points = [];
  let projected = new Float32Array(0);
  let width = 0;
  let height = 0;
  let time = 0;
  let frame = 0;
  let lastTime = null;
  let lastDraw = -Infinity;
  let paused = false;
  let motionOverride = false;
  let inView = true;
  let pageHidden = false;

  function wantsMotion() { return !paused && (!media.matches || motionOverride); }
  function canAnimate() { return wantsMotion() && inView && !pageHidden && !document.hidden; }

  function buildSurface() {
    const compact = Math.min(width, height) < 330;
    const rows = compact ? 40 : 58;
    const columns = compact ? 82 : 120;
    points = [];
    for (let row = 0; row < rows; row += 1) {
      const theta = Math.PI * (row + .5) / rows;
      const latitude = Math.cos(theta);
      const ring = Math.sin(theta);
      const count = Math.max(10, Math.round(columns * ring));
      for (let column = 0; column < count; column += 1) {
        const phi = TAU * (column + (row % 2) * .5) / count;
        points.push({
          x: ring * Math.cos(phi), y: latitude, z: ring * Math.sin(phi),
          ring, waveA: 3 * phi + 2 * theta, waveB: 5 * theta - 2 * phi,
          twist: 3 * theta, color: clamp(Math.floor((1 - latitude) * .5 * COLOR_BANDS), 0, COLOR_BANDS - 1),
        });
      }
    }
    projected = new Float32Array(points.length * 3);
  }

  function draw() {
    if (!width || !height) return;
    // Clearing leaves actual alpha transparency; there is no background image or black fill.
    context.clearRect(0, 0, width, height);
    for (const bucket of buckets) bucket.length = 0;
    const radius = Math.min(width, height) * .34;
    const dotScale = clamp(Math.min(width, height) / 400, .68, 1.15);
    const yaw = time * .075 + pointer.x * .28;
    const pitch = .16 + pointer.y * .18;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);

    for (let i = 0; i < points.length; i += 1) {
      const point = points[i];
      const radial = 1 + .10 * Math.sin(point.waveA + time * .46) * point.ring
        + .055 * Math.cos(point.waveB - time * .29);
      const twist = .18 * Math.sin(point.twist + time * .24);
      const ct = Math.cos(twist), st = Math.sin(twist);
      const px = (point.x * ct - point.z * st) * radial;
      const pz = (point.x * st + point.z * ct) * radial;
      const py = point.y * radial * .96;
      const rx = px * cy + pz * sy;
      const rz = -px * sy + pz * cy;
      let x = rx;
      let y = py * cp - rz * sp;
      let z = py * sp + rz * cp;

      // The pointer nudges the visible surface; moving away lets it settle smoothly.
      if (pointer.strength > .001 && z > -.1) {
        const distance = Math.hypot(x - pointer.x * 1.35, y + pointer.y * 1.35);
        const ripple = Math.sin(distance * 13 - time * 2.2) * Math.exp(-distance * distance * 4.5)
          * pointer.strength * .055;
        x *= 1 + ripple;
        y *= 1 + ripple;
        z += ripple;
      }

      const perspective = 3.8 / (3.8 - z * .4);
      const depth = clamp(Math.floor((z + 1.3) / 2.6 * DEPTH_BANDS), 0, DEPTH_BANDS - 1);
      const offset = i * 3;
      projected[offset] = width * .5 + x * radius * perspective;
      projected[offset + 1] = height * .49 - y * radius * perspective;
      projected[offset + 2] = dotScale * (.43 + .73 * depth / (DEPTH_BANDS - 1));
      buckets[depth * COLOR_BANDS + point.color].push(offset);
    }

    // Batch dots by depth and hue to avoid thousands of individual paint calls.
    for (let depth = 0; depth < DEPTH_BANDS; depth += 1) {
      const alpha = .07 + .77 * (depth / (DEPTH_BANDS - 1)) ** 1.8;
      for (let color = 0; color < COLOR_BANDS; color += 1) {
        const bucket = buckets[depth * COLOR_BANDS + color];
        if (!bucket.length) continue;
        context.fillStyle = `rgba(${colors[color]},${alpha})`;
        context.beginPath();
        for (const offset of bucket) {
          const x = projected[offset], y = projected[offset + 1], r = projected[offset + 2];
          context.moveTo(x + r, y);
          context.arc(x, y, r, 0, TAU);
        }
        context.fill();
      }
    }
  }

  function resize() {
    const bounds = stage.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    buildSurface();
    draw();
  }

  function stop() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastTime = null;
    lastDraw = -Infinity;
  }

  function tick(timestamp) {
    frame = 0;
    if (!canAnimate()) return;
    const delta = lastTime === null ? 0 : Math.min((timestamp - lastTime) / 1000, .05);
    lastTime = timestamp;
    time += delta;
    const easing = 1 - Math.exp(-delta * 5);
    pointer.x += (pointer.targetX - pointer.x) * easing;
    pointer.y += (pointer.targetY - pointer.y) * easing;
    pointer.strength += (pointer.targetStrength - pointer.strength) * easing;
    // A 30 fps paint cap and a lower mobile point count keep this decorative element light.
    if (timestamp - lastDraw >= 1000 / 30) {
      draw();
      lastDraw = timestamp;
    }
    frame = window.requestAnimationFrame(tick);
  }

  function reconcile() {
    const playing = wantsMotion();
    toggle.textContent = playing ? 'Pause' : 'Play';
    toggle.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} particle animation`);
    toggle.title = `${playing ? 'Pause' : 'Play'} particle animation`;
    if (!canAnimate()) stop();
    else if (!frame) frame = window.requestAnimationFrame(tick);
  }

  function resetPointer() {
    pointer.targetX = 0;
    pointer.targetY = 0;
    pointer.targetStrength = 0;
  }

  stage.addEventListener('pointermove', (event) => {
    if (!canAnimate()) return;
    const bounds = stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointer.targetX = clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1);
    pointer.targetY = clamp((event.clientY - bounds.top) / bounds.height * 2 - 1, -1, 1);
    pointer.targetStrength = 1;
  }, { passive: true });
  stage.addEventListener('pointerleave', resetPointer);
  stage.addEventListener('pointercancel', resetPointer);
  stage.addEventListener('pointerup', (event) => { if (event.pointerType === 'touch') resetPointer(); });
  toggle.addEventListener('click', () => {
    if (wantsMotion()) paused = true;
    else { paused = false; motionOverride = media.matches; }
    reconcile();
  });
  media.addEventListener('change', () => {
    motionOverride = false;
    resetPointer();
    reconcile();
  });
  document.addEventListener('visibilitychange', reconcile);
  window.addEventListener('pagehide', () => { pageHidden = true; stop(); });
  window.addEventListener('pageshow', () => { pageHidden = false; reconcile(); });
  window.addEventListener('resize', resize, { passive: true });
  if ('ResizeObserver' in window) new window.ResizeObserver(resize).observe(stage);
  if ('IntersectionObserver' in window) {
    new window.IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      reconcile();
    }, { rootMargin: '80px' }).observe(stage);
  }

  resize();
  toggle.hidden = false;
  reconcile();
})();
