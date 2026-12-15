// Harbour Lights — a spot the difference game in four scenes.
// Two near-identical pictures sit side by side; click (or ring with the
// keyboard) every difference. Found differences get a glowing ring on both
// pictures, and the counter always shows how many are left.
import { LEVELS, SCENE_W, SCENE_H } from './scenes.js';
import { circle, ellipse, poly, rect, roundRect, line, vGradient, glow, seeded } from './draw.js';
import { unlockAudio, playFind, playWrong, playHint, playClick, playLevelClear, playWin } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
document.getElementById('fallback')?.remove();

const W = 1280, H = 800;
const PANEL_Y = 122;
const PANELS = [
  { x: 26, y: PANEL_Y, label: 'ORIGINAL' },
  { x: 650, y: PANEL_Y, label: 'SPOT THE CHANGES' },
];
const FONT = '"Segoe UI", system-ui, Arial, sans-serif';

const state = {
  screen: 'menu', // menu | play | levelClear | win
  level: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: 3,
  score: 0,
  levelScore: 0,
  startedAt: 0,
  elapsedBefore: 0,
  totalTime: 0,
  message: '',
  messageAt: 0,
  combo: 0,
  shake: 0,
  cursor: { panel: 1, x: 300, y: 236, visible: false },
  hint: null, // { index, until }
  wrongMarks: [], // { panel, x, y, at }
  particles: [],
  clearAt: 0,
  lens: { on: false, panel: 1, x: 300, y: 236 },
  totalMistakes: 0,
  hintsUsed: 0,
  bestStreak: 0,
  starsTotal: 0,
};

const level = () => LEVELS[state.level];
const remaining = () => level().differences.length - state.found.size;
const elapsed = () =>
  state.elapsedBefore + (state.screen === 'play' ? (performance.now() - state.startedAt) / 1000 : 0);

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function startLevel(index, keepScore = true) {
  state.level = index;
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.levelScore = 0;
  if (!keepScore) { state.score = 0; state.totalTime = 0; state.totalMistakes = 0; state.hintsUsed = 0; state.bestStreak = 0; state.starsTotal = 0; }
  state.elapsedBefore = 0;
  state.startedAt = performance.now();
  state.combo = 0;
  state.hint = null;
  state.wrongMarks = [];
  state.particles = [];
  state.screen = 'play';
  say(`${level().name} — find all ${level().differences.length} differences`);
}

function say(text) {
  state.message = text;
  state.messageAt = performance.now();
}

function burst(px, py, colours) {
  for (let i = 0; i < 34; i++) {
    const ang = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 190;
    state.particles.push({
      x: px, y: py,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed - 70,
      life: 0.85 + Math.random() * 0.5,
      born: performance.now(),
      r: 2.4 + Math.random() * 3.6,
      colour: colours[i % colours.length],
    });
  }
}

function guess(panel, sx, sy) {
  if (state.screen !== 'play') return;
  const diffs = level().differences;
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(d.x - sx, d.y - sy);
    if (dist < d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.combo += 1;
    state.bestStreak = Math.max(state.bestStreak, state.combo);
    const points = 100 + (state.combo - 1) * 20;
    state.score += points;
    state.levelScore += points;
    if (state.hint?.index === best) state.hint = null;
    const d = diffs[best];
    for (const p of PANELS) burst(p.x + d.x, p.y + d.y, ['#b8f28d', '#ffd166', '#ffffff', '#8fd6ff']);
    playFind(state.combo);
    if (remaining() === 0) { say(`Found it — ${d.label}. Scene complete!`); finishLevel(); }
    else say(`Found it — ${d.label}. ${remaining()} left!${state.combo >= 3 ? ` 🔥 streak x${state.combo}` : ''}`);
  } else {
    state.mistakes += 1;
    state.totalMistakes += 1;
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    state.shake = performance.now();
    state.wrongMarks.push({ panel, x: sx, y: sy, at: performance.now() });
    playWrong();
    say('Not there — keep looking. (-25)');
  }
}

function finishLevel() {
  const secs = elapsed();
  state.totalTime += secs;
  const timeBonus = Math.max(0, 600 - Math.floor(secs) * 4);
  const cleanBonus = state.mistakes === 0 ? 250 : 0;
  state.starsTotal += state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
  state.score += timeBonus + cleanBonus;
  state.levelScore += timeBonus + cleanBonus;
  state.elapsedBefore = secs;
  state.clearAt = performance.now();
  if (state.level === LEVELS.length - 1) {
    state.screen = 'win';
    playWin();
    for (let i = 0; i < 5; i++) {
      setTimeout(() => burst(220 + i * 210, 210 + (i % 2) * 90, ['#ffd166', '#ff8fa3', '#8fd6ff', '#b8f28d']), i * 170);
    }
  } else {
    state.screen = 'levelClear';
    playLevelClear();
  }
}

function useHint() {
  if (state.screen !== 'play' || state.hintsLeft <= 0) return;
  const open = level().differences.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  state.hint = { index: open[Math.floor(Math.random() * open.length)], until: performance.now() + 2600 };
  playHint();
  say('Hint: watch the pulsing ring. (-50)');
}

// ------------------------------------------------------------ buttons
const buttons = [];
function button(id, x, y, w, h, label, opts = {}) {
  buttons.push({ id, x, y, w, h, label, ...opts });
  const { fill = '#2b3a6e', text = '#eaf0ff', accent = false, disabled = false } = opts;
  ctx.save();
  if (disabled) ctx.globalAlpha = 0.45;
  if (accent) glow(ctx, x + w / 2, y + h / 2, w * 0.62, '#ffb26b', 0.4);
  roundRect(ctx, x, y, w, h, h / 2, accent ? '#f2a65a' : fill);
  ctx.strokeStyle = accent ? '#ffd9a0' : 'rgba(150,180,255,0.45)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.stroke();
  ctx.fillStyle = accent ? '#3a2410' : text;
  ctx.font = `700 ${opts.fontSize ?? 19}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

function handleButton(id) {
  unlockAudio();
  playClick();
  if (id === 'play') startLevel(0, false);
  else if (id.startsWith('level-')) startLevel(Number(id.slice(6)), false);
  else if (id === 'hint') useHint();
  else if (id === 'restart') { state.score -= state.levelScore; startLevel(state.level); }
  else if (id === 'next') startLevel(state.level + 1);
  else if (id === 'again') startLevel(0, false);
  else if (id === 'menu') state.screen = 'menu';
  else if (id === 'lens') { state.lens.on = !state.lens.on; say(state.lens.on ? 'Magnifier on — move over a picture to zoom in. Clicks still count.' : 'Magnifier off.'); }
}

// ------------------------------------------------------------ drawing
function drawBackground(t) {
  vGradient(ctx, 0, 0, W, H, [[0, '#16224a'], [0.55, '#101a3a'], [1, '#0a1128']]);
  const rnd = seeded(7);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W, y = rnd() * H;
    ctx.save();
    ctx.globalAlpha = 0.1 + 0.25 * Math.abs(Math.sin(t * 1.2 + i));
    circle(ctx, x, y, 1.3, '#c9d6ff');
    ctx.restore();
  }
  glow(ctx, 640, -60, 520, '#3d5aa8', 0.35);
}

function pill(x, y, label, value, accent = false) {
  ctx.font = `700 21px ${FONT}`;
  const w = Math.max(118, ctx.measureText(`${label} ${value}`).width + 44);
  if (accent) glow(ctx, x + w / 2, y + 24, w * 0.7, '#ffb26b', 0.45);
  roundRect(ctx, x, y, w, 48, 24, accent ? '#f2a65a' : 'rgba(43,58,110,0.85)');
  ctx.strokeStyle = accent ? '#ffd9a0' : 'rgba(150,180,255,0.4)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(x, y, w, 48, 24); ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = `600 15px ${FONT}`;
  ctx.fillStyle = accent ? '#6b3d14' : '#9db4e8';
  ctx.fillText(label, x + 20, y + 25);
  const lw = ctx.measureText(label).width;
  ctx.font = `800 23px ${FONT}`;
  ctx.fillStyle = accent ? '#3a2410' : '#ffffff';
  ctx.fillText(value, x + 28 + lw, y + 25);
  return w;
}

function drawHeader() {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `800 37px ${FONT}`;
  ctx.fillStyle = '#ffffff';
  ctx.fillText('⚓ Harbour Lights', 26, 52);
  ctx.font = `600 17px ${FONT}`;
  ctx.fillStyle = '#9db4e8';
  const sub = state.screen === 'menu'
    ? 'a spot the difference game in four scenes · 28 differences'
    : `level ${state.level + 1} of ${LEVELS.length} · ${level().name} — ${level().tagline}`;
  ctx.fillText(sub, 28, 80);

  // HUD pills, right aligned: the big counter is the star
  const items = [
    ['FOUND', `${state.found.size} / ${level().differences.length}`, false],
    ['LEFT', `${remaining()}`, true],
    ['TIME', fmtTime(elapsed()), false],
    ['SCORE', `${state.score}`, false],
  ];
  ctx.font = `700 21px ${FONT}`;
  const widths = items.map(([l, v]) => Math.max(118, ctx.measureText(`${l} ${v}`).width + 44));
  let x = W - 26 - widths.reduce((a, b) => a + b, 0) - 12 * (items.length - 1);
  items.forEach(([l, v, acc], i) => { pill(x, 22, l, v, acc); x += widths[i] + 12; });
}

function drawPanel(panel, variant, t) {
  const { x, y } = panel;
  ctx.save();
  // frame + drop shadow
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  roundRect(ctx, x - 5, y - 5, SCENE_W + 10, SCENE_H + 10, 16, '#f4ead8');
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, SCENE_W, SCENE_H, 12);
  ctx.clip();
  ctx.translate(x, y);
  level().draw(ctx, variant === 'b', t);
  ctx.restore();
  // label chip
  ctx.font = `800 14px ${FONT}`;
  const label = panel.label;
  const w = ctx.measureText(label).width + 30;
  roundRect(ctx, x + 14, y + SCENE_H - 44, w, 30, 15, 'rgba(10,16,38,0.72)');
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 29, y + SCENE_H - 28);
}

function drawMarkers(t) {
  const now = performance.now();
  for (const panel of PANELS) {
    for (const i of state.found) {
      const d = level().differences[i];
      const x = panel.x + d.x, y = panel.y + d.y;
      const pulse = 1 + Math.sin(t * 3.2 + i) * 0.05;
      const r = Math.min(d.r, 40) * pulse;
      glow(ctx, x, y, r * 1.7, '#b8f28d', 0.5);
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#d9ffb0'; ctx.lineWidth = 7; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#5fae3f'; ctx.lineWidth = 3.4; ctx.stroke();
      // tick badge
      circle(ctx, x + r * 0.72, y - r * 0.72, 13, '#5fae3f');
      ctx.beginPath();
      ctx.moveTo(x + r * 0.72 - 6, y - r * 0.72);
      ctx.lineTo(x + r * 0.72 - 1.5, y - r * 0.72 + 5);
      ctx.lineTo(x + r * 0.72 + 7, y - r * 0.72 - 5);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.stroke();
    }
    // hint pulse
    if (state.hint && now < state.hint.until) {
      const d = level().differences[state.hint.index];
      const x = panel.x + d.x, y = panel.y + d.y;
      const u = ((now % 900) / 900);
      ctx.beginPath(); ctx.arc(x, y, 18 + u * 46, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,209,102,${0.9 * (1 - u)})`;
      ctx.lineWidth = 5; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.5; ctx.stroke();
    }
    // wrong-click crosses
    state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 750);
    for (const m of state.wrongMarks) {
      if (PANELS[m.panel] !== panel) continue;
      const u = (now - m.at) / 750;
      const x = panel.x + m.x, y = panel.y + m.y;
      ctx.save();
      ctx.globalAlpha = 1 - u;
      ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      const s = 15 + u * 8;
      line(ctx, x - s, y - s, x + s, y + s, '#ff6b6b', 6);
      line(ctx, x + s, y - s, x - s, y + s, '#ff6b6b', 6);
      ctx.restore();
    }
  }
}

function drawCursor(t) {
  if (!state.cursor.visible || state.screen !== 'play') return;
  const panel = PANELS[state.cursor.panel];
  const x = panel.x + state.cursor.x, y = panel.y + state.cursor.y;
  const r = 26 + Math.sin(t * 4) * 2.5;
  glow(ctx, x, y, r * 1.8, '#ffd166', 0.45);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4; ctx.stroke();
  line(ctx, x - r - 9, y, x - r + 7, y, '#ffd166', 4);
  line(ctx, x + r - 7, y, x + r + 9, y, '#ffd166', 4);
  line(ctx, x, y - r - 9, x, y - r + 7, '#ffd166', 4);
  line(ctx, x, y + r - 7, x, y + r + 9, '#ffd166', 4);
  circle(ctx, x, y, 3.5, '#ffd166');
}


function drawLens(t) {
  if (!state.lens.on || state.screen !== 'play') return;
  const panel = PANELS[state.lens.panel];
  const cx = panel.x + state.lens.x, cy = panel.y + state.lens.y;
  const R = 96, ZOOM = 1.9;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  circle(ctx, cx, cy, R + 7, '#f2a65a');
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  ctx.translate(cx, cy); ctx.scale(ZOOM, ZOOM);
  ctx.translate(-state.lens.x, -state.lens.y);
  level().draw(ctx, state.lens.panel === 1, t);
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd9a0'; ctx.lineWidth = 3; ctx.stroke();
  // handle
  line(ctx, cx + R * 0.72, cy + R * 0.72, cx + R * 0.72 + 44, cy + R * 0.72 + 44, '#f2a65a', 17);
  line(ctx, cx + R * 0.72, cy + R * 0.72, cx + R * 0.72 + 44, cy + R * 0.72 + 44, '#c97b3d', 8);
  ctx.font = `800 15px ${FONT}`;
  ctx.textAlign = 'center';
  const label = '🔍 1.9x';
  const w = ctx.measureText(label).width + 26;
  roundRect(ctx, cx - w / 2, cy - R - 34, w, 28, 14, 'rgba(10,16,38,0.8)');
  ctx.fillStyle = '#ffe9a8';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, cx, cy - R - 19);
}

function drawParticles() {
  const now = performance.now();
  state.particles = state.particles.filter((p) => (now - p.born) / 1000 < p.life);
  for (const p of state.particles) {
    const age = (now - p.born) / 1000;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 260 * age * age;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - age / p.life);
    circle(ctx, x, y, p.r, p.colour);
    ctx.restore();
  }
}

function drawFooter() {
  const y = PANEL_Y + SCENE_H + 26;
  // progress dots
  const diffs = level().differences;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `700 16px ${FONT}`;
  ctx.fillStyle = '#9db4e8';
  ctx.fillText('DIFFERENCES', 28, y + 26);
  diffs.forEach((d, i) => {
    const x = 152 + i * 34;
    if (state.found.has(i)) {
      circle(ctx, x, y + 26, 13, '#5fae3f');
      ctx.beginPath();
      ctx.moveTo(x - 6, y + 26); ctx.lineTo(x - 1.5, y + 31); ctx.lineTo(x + 7, y + 20);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(x, y + 26, 13, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(157,180,232,0.65)'; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.fillStyle = '#9db4e8';
      ctx.font = `800 16px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText('?', x, y + 27);
      ctx.textAlign = 'left';
    }
  });
  ctx.font = `700 17px ${FONT}`;
  ctx.fillStyle = '#c9d6ff';
  ctx.fillText(`mistakes ${state.mistakes}`, 500, y + 26);
  if (state.combo >= 2) {
    ctx.font = `800 18px ${FONT}`;
    ctx.fillStyle = '#ffb26b';
    ctx.fillText(`🔥 streak x${state.combo}`, 500, y + 52);
  }

  button('lens', 640, y + 2, 150, 50, state.lens.on ? '🔍 Lens on' : '🔍 Lens', { accent: state.lens.on, disabled: state.screen !== 'play' });
  button('hint', 802, y + 2, 150, 50, `💡 Hint (${state.hintsLeft})`, { disabled: state.hintsLeft <= 0 || state.screen !== 'play' });
  button('restart', 964, y + 2, 140, 50, '↻ Restart', { disabled: state.screen !== 'play' });
  button('menu', 1116, y + 2, 138, 50, '☰ Scenes', {});

  // message + controls line
  const age = performance.now() - state.messageAt;
  ctx.textAlign = 'center';
  ctx.font = `700 21px ${FONT}`;
  ctx.fillStyle = age < 4200 ? '#ffe9a8' : 'rgba(201,214,255,0.85)';
  ctx.fillText(
    age < 4200 && state.message ? state.message : 'click a difference in either picture · 🔍 lens or M zooms · arrow keys + Enter · H hint · R restart',
    W / 2, y + 92,
  );
}

function drawMenu(t) {
  // both pictures as a living preview, dimmed under the menu card
  drawPanel(PANELS[0], 'a', t);
  drawPanel(PANELS[1], 'b', t);
  rect(ctx, 0, PANEL_Y - 14, W, SCENE_H + 28, 'rgba(8,12,30,0.42)');
  const cw = 620, ch = 430, cx = (W - cw) / 2, cy = 168;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
  roundRect(ctx, cx, cy, cw, ch, 26, 'rgba(18,27,58,0.96)');
  ctx.restore();
  ctx.strokeStyle = 'rgba(150,180,255,0.4)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, 26); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = `800 46px ${FONT}`;
  ctx.fillStyle = '#ffffff';
  ctx.fillText('Harbour Lights', W / 2, cy + 72);
  ctx.font = `600 20px ${FONT}`;
  ctx.fillStyle = '#c9d6ff';
  ctx.fillText('Two pictures. Seven differences hiding in each scene.', W / 2, cy + 112);
  ctx.fillText('Click what changed — in either picture.', W / 2, cy + 142);
  ctx.font = `600 17px ${FONT}`;
  ctx.fillStyle = '#9db4e8';
  ctx.fillText('⌨ arrow keys + Enter works too · 💡 hints cost 50 · wrong clicks cost 25', W / 2, cy + 182);
  button('play', W / 2 - 150, cy + 212, 300, 64, '▶  Start spotting', { accent: true, fontSize: 24 });
  ctx.font = `700 16px ${FONT}`;
  ctx.fillStyle = '#9db4e8';
  ctx.fillText('OR JUMP TO A SCENE', W / 2, cy + 322);
  LEVELS.forEach((lv, i) => {
    button(`level-${i}`, W / 2 - 291 + i * 148, cy + 340, 138, 52, `${i + 1} · ${lv.name}`, { fontSize: 14 });
  });
}

function drawOverlayCard(title, lines, t) {
  const u = Math.min(1, (performance.now() - state.clearAt) / 380);
  const scale = 0.92 + 0.08 * u;
  const cw = 560, ch = 348;
  const cx = W / 2, cy = PANEL_Y + SCENE_H / 2;
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(scale, scale); ctx.translate(-cx, -cy);
  ctx.globalAlpha = u;
  ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 44; ctx.shadowOffsetY = 16;
  roundRect(ctx, cx - cw / 2, cy - ch / 2, cw, ch, 26, 'rgba(18,27,58,0.97)');
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255,209,102,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(cx - cw / 2, cy - ch / 2, cw, ch, 26); ctx.stroke();
  ctx.textAlign = 'center';
  let titleSize = 42;
  ctx.font = `800 ${titleSize}px ${FONT}`;
  while (ctx.measureText(title).width > cw - 56 && titleSize > 24) {
    titleSize -= 2;
    ctx.font = `800 ${titleSize}px ${FONT}`;
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillText(title, cx, cy - ch / 2 + 72);
  ctx.font = `600 21px ${FONT}`;
  ctx.fillStyle = '#c9d6ff';
  lines.forEach((ln, i) => ctx.fillText(ln, cx, cy - ch / 2 + 122 + i * 36));
  ctx.restore();
  return { cx, cy, ch };
}

function drawLevelClear(t) {
  const starsEarned = state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
  const { cx, cy, ch } = drawOverlayCard(
    `🎉 ${level().name} complete!`,
    [
      `${'★'.repeat(starsEarned)}${'☆'.repeat(3 - starsEarned)}   all ${level().differences.length} differences found`,
      `time ${fmtTime(state.elapsedBefore)} · mistakes ${state.mistakes}`,
      `scene score ${state.levelScore} · total ${state.score}`,
    ],
    t,
  );
  button('next', cx - 170, cy + ch / 2 - 92, 340, 62, `Next scene: ${LEVELS[state.level + 1].name} →`, { accent: true, fontSize: 21 });
}

function drawWin(t) {
  const { cx, cy, ch } = drawOverlayCard(
    '🏆 Every difference found!',
    [
      `all ${LEVELS.length} scenes cleared · total time ${fmtTime(state.totalTime)}`,
      `final score ${state.score} · ★ ${state.starsTotal} / ${LEVELS.length * 3}`,
      `mistakes ${state.totalMistakes} · hints used ${state.hintsUsed} · best streak x${state.bestStreak}`,
      'sharp eyes, keeper of the harbour lights',
    ],
    t,
  );
  button('again', cx - 262, cy + ch / 2 - 92, 252, 62, '▶ Play again', { accent: true, fontSize: 21 });
  button('menu', cx + 10, cy + ch / 2 - 92, 252, 62, '☰ Scenes', { fontSize: 21 });
}

function frame(nowMs) {
  const t = nowMs / 1000;
  buttons.length = 0;
  ctx.save();
  const shakeAge = nowMs - state.shake;
  if (shakeAge < 260) {
    const m = (1 - shakeAge / 260) * 5;
    ctx.translate(Math.sin(nowMs * 0.09) * m, 0);
  }
  drawBackground(t);
  drawHeader();
  if (state.screen === 'menu') {
    drawMenu(t);
  } else {
    drawPanel(PANELS[0], 'a', t);
    drawPanel(PANELS[1], 'b', t);
    drawMarkers(t);
    drawLens(t);
    drawCursor(t);
    if (state.screen === 'levelClear') drawLevelClear(t);
    if (state.screen === 'win') drawWin(t);
  }
  drawParticles();
  if (state.screen !== 'menu') drawFooter();
  else {
    ctx.textAlign = 'center';
    ctx.font = `600 17px ${FONT}`;
    ctx.fillStyle = 'rgba(201,214,255,0.8)';
    ctx.fillText('four hand-drawn scenes · 28 differences · magnifier lens · streaks and stars · plays fully offline', W / 2, H - 34);
  }
  ctx.restore();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ------------------------------------------------------------ input
function toCanvas(evt) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((evt.clientX - r.left) / r.width) * W,
    y: ((evt.clientY - r.top) / r.height) * H,
  };
}

canvas.addEventListener('pointerdown', (evt) => {
  canvas.focus();
  unlockAudio();
  const { x, y } = toCanvas(evt);
  for (const b of [...buttons].reverse()) {
    if (!b.disabled && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      handleButton(b.id);
      return;
    }
  }
  if (state.screen !== 'play') return;
  PANELS.forEach((panel, i) => {
    const sx = x - panel.x, sy = y - panel.y;
    if (sx >= 0 && sx <= SCENE_W && sy >= 0 && sy <= SCENE_H) {
      state.cursor = { panel: i, x: sx, y: sy, visible: false };
      guess(i, sx, sy);
    }
  });
});

canvas.addEventListener('pointermove', (evt) => {
  const { x, y } = toCanvas(evt);
  PANELS.forEach((panel, i) => {
    const sx = x - panel.x, sy = y - panel.y;
    if (sx >= 0 && sx <= SCENE_W && sy >= 0 && sy <= SCENE_H) {
      state.lens.panel = i; state.lens.x = sx; state.lens.y = sy;
    }
  });
});

canvas.addEventListener('keydown', (evt) => {
  const key = evt.key;
  unlockAudio();
  if (state.screen === 'menu' && (key === 'Enter' || key === ' ')) { handleButton('play'); evt.preventDefault(); return; }
  if (state.screen === 'levelClear' && (key === 'Enter' || key === 'n' || key === 'N')) { handleButton('next'); return; }
  if (state.screen === 'win' && key === 'Enter') { handleButton('again'); return; }
  if (state.screen !== 'play') return;
  const step = evt.shiftKey ? 42 : 16;
  const cur = state.cursor;
  if (key.startsWith('Arrow')) {
    cur.visible = true;
    if (key === 'ArrowLeft') cur.x -= step;
    if (key === 'ArrowRight') cur.x += step;
    if (key === 'ArrowUp') cur.y -= step;
    if (key === 'ArrowDown') cur.y += step;
    if (cur.x < 8 && cur.panel === 1) { cur.panel = 0; cur.x = SCENE_W - 12; }
    if (cur.x > SCENE_W - 8 && cur.panel === 0) { cur.panel = 1; cur.x = 12; }
    cur.x = Math.max(8, Math.min(SCENE_W - 8, cur.x));
    cur.y = Math.max(8, Math.min(SCENE_H - 8, cur.y));
    evt.preventDefault();
  } else if (key === 'Enter' || key === ' ') {
    cur.visible = true;
    guess(cur.panel, cur.x, cur.y);
    evt.preventDefault();
  } else if (key === 'm' || key === 'M') handleButton('lens');
  else if (key === 'h' || key === 'H') useHint();
  else if (key === 'r' || key === 'R') handleButton('restart');
});

// Read-only peek for automated play-testing and screenshots.
window.__harbourLights = {
  state: () => ({
    screen: state.screen,
    level: state.level,
    found: [...state.found],
    remaining: remaining(),
    mistakes: state.mistakes,
    hintsLeft: state.hintsLeft,
    score: state.score,
    cursor: { ...state.cursor },
    combo: state.combo,
    lensOn: state.lens.on,
  }),
  differencePoints: () =>
    level().differences.map((d, i) => ({
      index: i,
      found: state.found.has(i),
      left: { x: PANELS[0].x + d.x, y: PANELS[0].y + d.y },
      right: { x: PANELS[1].x + d.x, y: PANELS[1].y + d.y },
    })),
};
