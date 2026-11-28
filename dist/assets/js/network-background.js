export function densityForViewport(width) {
  const capped = Math.min(Math.max(width, 320), 1920);
  return Math.round(18 + ((capped - 320) / 1600) * 38);
}

export function shouldAnimate(reducedMotion, visibilityState) {
  return !reducedMotion && visibilityState === 'visible';
}

export function createNetworkBackground(canvas, options = {}) {
  const context = canvas.getContext('2d');
  const win = options.window || window;
  const doc = options.document || document;
  const media = win.matchMedia('(prefers-reduced-motion: reduce)');
  let nodes = [];
  let frame = 0;
  let width = 0;
  let height = 0;

  function seed() {
    const count = densityForViewport(width);
    nodes = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .16,
      vy: (Math.random() - .5) * .16,
      phase: index * .47,
    }));
  }

  function resize() {
    const ratio = Math.min(win.devicePixelRatio || 1, 1.5);
    width = win.innerWidth;
    height = win.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    seed();
    draw(performance.now(), false);
  }

  function draw(time, move = true) {
    context.clearRect(0, 0, width, height);
    const maxDistance = width < 600 ? 115 : 165;
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      if (move) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }
      for (let j = i + 1; j < nodes.length; j += 1) {
        const other = nodes[j];
        const distance = Math.hypot(node.x - other.x, node.y - other.y);
        if (distance > maxDistance) continue;
        const pulse = Math.max(0, Math.sin(time / 1100 + node.phase + j * .1));
        context.strokeStyle = `rgba(${pulse > .88 ? '70,166,255' : '36,111,190'},${(1 - distance / maxDistance) * (.13 + pulse * .11)})`;
        context.lineWidth = pulse > .88 ? 1.15 : .65;
        context.beginPath();
        context.moveTo(node.x, node.y);
        context.lineTo(other.x, other.y);
        context.stroke();
      }
      context.fillStyle = i % 9 === 0 ? 'rgba(139,92,246,.55)' : 'rgba(46,159,255,.58)';
      context.beginPath();
      context.arc(node.x, node.y, i % 7 === 0 ? 2.3 : 1.55, 0, Math.PI * 2);
      context.fill();
    }
  }

  function tick(time) {
    draw(time);
    frame = win.requestAnimationFrame(tick);
  }

  function stop() {
    if (frame) win.cancelAnimationFrame(frame);
    frame = 0;
  }

  function start() {
    stop();
    if (shouldAnimate(media.matches, doc.visibilityState)) frame = win.requestAnimationFrame(tick);
    else draw(performance.now(), false);
  }

  function handleVisibility() { start(); }
  function handleMotion() { start(); }
  function destroy() {
    stop();
    win.removeEventListener('resize', resize);
    doc.removeEventListener('visibilitychange', handleVisibility);
    media.removeEventListener?.('change', handleMotion);
  }

  win.addEventListener('resize', resize, { passive: true });
  doc.addEventListener('visibilitychange', handleVisibility);
  media.addEventListener?.('change', handleMotion);
  resize();
  return { start, stop, resize, destroy };
}
