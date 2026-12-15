// Small canvas drawing helpers shared by every scene. All art is procedural:
// no images, fonts or other assets are ever loaded.

// Deterministic random source, so both pictures get identical decoration.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function poly(c, pts, fill) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function rect(c, x, y, w, h, fill) {
  if (fill) c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function roundRect(c, x, y, w, h, r, fill) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function line(c, x1, y1, x2, y2, stroke, width = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round'; c.stroke();
}

export function vGradient(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  return g;
}

export function glow(c, x, y, r, colour, alpha = 0.55) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}

// A soft puffy cloud made of overlapping ellipses.
export function cloud(c, x, y, scale, colour, alpha = 0.9) {
  c.save();
  c.globalAlpha = alpha;
  ellipse(c, x, y, 46 * scale, 17 * scale, colour);
  ellipse(c, x - 30 * scale, y + 5 * scale, 30 * scale, 13 * scale, colour);
  ellipse(c, x + 32 * scale, y + 5 * scale, 32 * scale, 14 * scale, colour);
  ellipse(c, x + 2 * scale, y - 12 * scale, 30 * scale, 16 * scale, colour);
  c.restore();
}

// A little bird: two arcs, flapping gently with time.
export function bird(c, x, y, size, colour, t, phase = 0) {
  const flap = Math.sin(t * 6 + phase) * size * 0.35;
  c.beginPath();
  c.moveTo(x - size, y + flap);
  c.quadraticCurveTo(x - size * 0.4, y - size * 0.55, x, y);
  c.quadraticCurveTo(x + size * 0.4, y - size * 0.55, x + size, y + flap);
  c.strokeStyle = colour; c.lineWidth = Math.max(2, size * 0.16);
  c.lineCap = 'round'; c.stroke();
}

// Twinkling star field in the top band of a scene.
export function stars(c, seed, count, w, maxY, t, colour = '#ffffff') {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * w, y = rnd() * maxY, r = 0.8 + rnd() * 1.7;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.6 + i * 1.7));
    c.save();
    c.globalAlpha = tw * (1 - y / (maxY * 1.6));
    circle(c, x, y, r, colour);
    c.restore();
  }
}

// Wavy water band with moving highlight strokes.
export function water(c, y, w, h, top, bottom, t, sparkle) {
  vGradient(c, 0, y, w, h, [[0, top], [1, bottom]]);
  const rnd = seeded(777);
  c.save();
  c.strokeStyle = sparkle;
  c.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = rnd() * w;
    const yy = y + 8 + rnd() * (h - 16);
    const len = 12 + rnd() * 34;
    const drift = Math.sin(t * 1.3 + i * 2.1) * 5;
    c.globalAlpha = 0.12 + rnd() * 0.25;
    c.lineWidth = 2 + rnd() * 2;
    c.beginPath();
    c.moveTo(x + drift, yy);
    c.lineTo(x + drift + len, yy);
    c.stroke();
  }
  c.restore();
}

// A pine tree with layered branches and optional snow.
export function pine(c, x, y, h, colour, snowColour = null) {
  rect(c, x - 4, y - h * 0.16, 8, h * 0.16, '#5a4030');
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const ty = y - h * 0.12 - (h * 0.82 * i) / tiers;
    const tw = (h * 0.52 * (tiers - i)) / tiers;
    poly(c, [[x - tw / 2, ty], [x + tw / 2, ty], [x, ty - h * 0.34]], colour);
    if (snowColour) {
      poly(c, [[x - tw * 0.3, ty - h * 0.1], [x + tw * 0.3, ty - h * 0.1], [x, ty - h * 0.34]], snowColour);
    }
  }
}
