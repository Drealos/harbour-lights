// The four hand-drawn scenes. Each scene is drawn twice per frame: once as
// the original (variant "a") and once with its ten differences (variant
// "b"). A difference entry gives the click target in scene coordinates
// (600 x 472) and the scene code branches on `changed` to draw it.
import { circle, ellipse, poly, rect, roundRect, line, vGradient, glow, cloud, bird, stars, water, pine, seeded } from './draw.js';

export const SCENE_W = 600;
export const SCENE_H = 472;

export const LEVELS = [
  {
    name: 'Dusk Harbour',
    tagline: 'the fleet is coming home',
    draw: drawHarbour,
    differences: [
      { x: 76, y: 62, r: 42, label: 'the moon changed shape' },
      { x: 492, y: 216, r: 48, label: 'the lighthouse stripes changed colour' },
      { x: 252, y: 292, r: 50, label: 'the big sail changed colour' },
      { x: 368, y: 86, r: 38, label: 'a seagull flew away' },
      { x: 118, y: 258, r: 38, label: 'a cottage window went dark' },
      { x: 414, y: 394, r: 40, label: 'the buoy changed colour' },
      { x: 148, y: 428, r: 42, label: 'the harbour cat wandered off' },
      { x: 121, y: 338, r: 36, label: 'the jetty flag changed colour' },
      { x: 216, y: 415, r: 36, label: 'the crate star stamp vanished' },
      { x: 392, y: 352, r: 38, label: 'the little sail turned pink' },
    ],
  },
  {
    name: 'Snowy Village',
    tagline: 'first snow of the year',
    draw: drawVillage,
    differences: [
      { x: 88, y: 68, r: 44, label: 'a cloud covered the sun' },
      { x: 214, y: 166, r: 42, label: 'the chimney smoke stopped' },
      { x: 336, y: 148, r: 40, label: 'the tree lost its star' },
      { x: 142, y: 302, r: 42, label: 'the cottage door changed colour' },
      { x: 452, y: 320, r: 44, label: 'the snowman swapped scarves' },
      { x: 292, y: 414, r: 48, label: 'the red sled is gone' },
      { x: 528, y: 260, r: 42, label: 'the street lamp went out' },
      { x: 452, y: 270, r: 36, label: 'the snowman hat band changed colour' },
      { x: 200, y: 438, r: 40, label: 'a robin landed on the pond' },
      { x: 336, y: 250, r: 38, label: 'a tree bauble changed colour' },
    ],
  },
  {
    name: 'Desert Oasis',
    tagline: 'rest stop on the long road',
    draw: drawOasis,
    differences: [
      { x: 148, y: 138, r: 42, label: 'the coconuts fell down' },
      { x: 438, y: 84, r: 48, label: 'the sun shrank' },
      { x: 478, y: 208, r: 40, label: 'the tent flag came down' },
      { x: 322, y: 316, r: 46, label: 'the saddle blanket changed colour' },
      { x: 176, y: 360, r: 40, label: 'the lantern went out' },
      { x: 252, y: 414, r: 42, label: 'the water lily changed colour' },
      { x: 564, y: 336, r: 42, label: 'the cactus flower bloomed' },
      { x: 250, y: 300, r: 38, label: 'a duck arrived at the pool' },
      { x: 404, y: 428, r: 36, label: 'the clay pot changed colour' },
      { x: 92, y: 210, r: 38, label: 'a bird crossed the dunes' },
    ],
  },
  {
    name: 'Coral Reef',
    tagline: 'down where the treasure sleeps',
    draw: drawReef,
    differences: [
      { x: 158, y: 148, r: 52, label: "the turtle's shell changed pattern" },
      { x: 368, y: 122, r: 48, label: 'the big fish changed colour' },
      { x: 528, y: 96, r: 44, label: 'the jellyfish drifted away' },
      { x: 468, y: 402, r: 50, label: 'the treasure chest opened' },
      { x: 118, y: 428, r: 42, label: 'the starfish changed colour' },
      { x: 292, y: 408, r: 44, label: 'a pink coral branch is missing' },
      { x: 84, y: 300, r: 42, label: 'the seahorse changed colour' },
      { x: 330, y: 452, r: 36, label: 'the pink shell changed colour' },
      { x: 470, y: 180, r: 38, label: 'a baby fish appeared' },
      { x: 210, y: 250, r: 38, label: 'the bubbles formed a ring' },
    ],
  },
];

// ---------------------------------------------------------------- harbour
function drawHarbour(c, changed, t) {
  vGradient(c, 0, 0, SCENE_W, 312, [[0, '#232c5c'], [0.45, '#5b3f78'], [0.78, '#c65f63'], [1, '#f2a65a']]);
  stars(c, 41, 70, SCENE_W, 170, t);
  glow(c, 310, 312, 190, '#ffb26b', 0.5);
  circle(c, 310, 314, 34, '#ffd9a0'); // setting sun on the horizon

  // difference 1: full moon becomes a crescent
  glow(c, 76, 62, 58, '#fff3c4', 0.35);
  circle(c, 76, 62, 27, '#fdf3d0');
  circle(c, 66, 54, 5, '#e8d9ac'); circle(c, 86, 72, 4, '#e8d9ac'); circle(c, 80, 48, 3, '#e8d9ac');
  if (changed) circle(c, 92, 52, 24, '#2c3568');

  cloud(c, 210, 74, 0.9, '#4a3f74', 0.75);
  cloud(c, 452, 52, 0.7, '#433a70', 0.7);
  cloud(c, 150, 150, 0.65, '#8a5570', 0.55);
  cloud(c, 520, 128, 0.55, '#7c4f6e', 0.5);

  // distant headlands
  poly(c, [[0, 312], [0, 272], [70, 252], [150, 282], [215, 312]], '#3a2f5e');
  poly(c, [[600, 312], [600, 258], [520, 246], [452, 284], [400, 312]], '#352b58');

  water(c, 312, SCENE_W, 160, '#7a4a72', '#1d2a52', t, '#ffd9a0');
  // sun glitter path
  const rnd = seeded(99);
  for (let i = 0; i < 26; i++) {
    const y = 318 + rnd() * 130;
    const spread = 14 + (y - 312) * 0.55;
    const x = 310 + (rnd() - 0.5) * spread * 2 + Math.sin(t * 2 + i) * 4;
    c.save(); c.globalAlpha = 0.35 + rnd() * 0.4;
    line(c, x - 8 - rnd() * 16, y, x + 8 + rnd() * 16, y, '#ffcf8f', 2.5);
    c.restore();
  }

  drawCottages(c, changed, t);
  drawLighthouse(c, changed, t);
  drawSailboat(c, 252, 350, 1, changed ? '#e4572e' : '#f6ead2', t); // difference 3: sail colour
  drawSailboat(c, 392, 376, 0.62, '#bcd6f7', t + 2);
  drawRowboat(c, 92, 398, t);

  // difference 4: middle seagull missing
  bird(c, 314, 68, 17, '#241f42', t, 0);
  if (!changed) bird(c, 368, 86, 15, '#241f42', t, 2);
  bird(c, 424, 58, 13, '#241f42', t, 4);

  // difference 6: buoy colour
  const bob = Math.sin(t * 1.8) * 3;
  glow(c, 414, 386 + bob, 30, changed ? '#7dffb0' : '#ff9a8a', 0.4);
  poly(c, [[398, 404 + bob], [430, 404 + bob], [422, 380 + bob], [406, 380 + bob]], changed ? '#2fae5f' : '#d64541');
  rect(c, 404, 390 + bob, 20, 6, '#fdf3d0');
  circle(c, 414, 374 + bob, 6, changed ? '#baffd2' : '#ffd9a0');
  ellipse(c, 414, 410 + bob, 26, 5, 'rgba(255,255,255,0.18)');

  drawDock(c, changed, t);
  // v3 extra differences 8-10
  line(c, 121, 356, 121, 322, '#2c2447', 4);
  poly(c, [[121, 322], [151, 330], [121, 340]], changed ? '#2fae5f' : '#e4572e');
  if (!changed) { circle(c, 216, 415, 10, '#ffd166'); circle(c, 216, 415, 5, '#8a5a44'); }
  poly(c, [[392, 330], [392, 368], [414, 368]], changed ? '#ff7fae' : '#bcd6f7');
}

function drawCottages(c, changed, t) {
  const houses = [
    { x: 22, w: 62, h: 58, wall: '#6b4a63', roof: '#3c2c50' },
    { x: 88, w: 64, h: 76, wall: '#7d5468', roof: '#463257' },
    { x: 156, w: 54, h: 52, wall: '#5f4468', roof: '#382a4c' },
  ];
  for (const hse of houses) {
    const base = 314, top = base - hse.h;
    rect(c, hse.x, top, hse.w, hse.h, hse.wall);
    poly(c, [[hse.x - 6, top], [hse.x + hse.w + 6, top], [hse.x + hse.w / 2, top - 26]], hse.roof);
    rect(c, hse.x + hse.w - 16, top - 22, 9, 18, '#4a3550');
  }
  // lit windows; difference 5: the middle cottage's big window goes dark
  const win = (x, y, w, h, lit) => {
    if (lit) glow(c, x + w / 2, y + h / 2, 26, '#ffca7a', 0.5);
    roundRect(c, x, y, w, h, 3, lit ? '#ffd166' : '#2c2c48');
    line(c, x + w / 2, y, x + w / 2, y + h, 'rgba(60,40,60,0.55)', 2);
    line(c, x, y + h / 2, x + w, y + h / 2, 'rgba(60,40,60,0.55)', 2);
  };
  win(38, 272, 18, 22, true);
  win(106, 244, 24, 28, !changed);
  win(128, 284, 16, 20, true);
  win(172, 278, 16, 20, true);
  roundRect(c, 96, 288, 18, 26, 8, '#43304e'); // door
  circle(c, 110, 302, 2.4, '#ffd166');
  // string lights along the shore
  c.save();
  c.strokeStyle = 'rgba(30,24,54,0.8)'; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(16, 238); c.quadraticCurveTo(118, 262, 222, 240); c.stroke();
  const cols = ['#ffd166', '#ff8fa3', '#8fd6ff', '#b8f28d'];
  for (let i = 0; i < 11; i++) {
    const u = i / 10;
    const x = 16 + (222 - 16) * u;
    const y = 238 + (240 - 238) * u + Math.sin(u * Math.PI) * 13;
    const tw = 0.7 + 0.3 * Math.sin(t * 3 + i * 1.4);
    c.globalAlpha = tw;
    glow(c, x, y + 5, 12, cols[i % 4], 0.6);
    circle(c, x, y + 5, 3.4, cols[i % 4]);
  }
  c.restore();
}

function drawLighthouse(c, changed, t) {
  // rocks
  poly(c, [[438, 340], [466, 312], [512, 306], [548, 326], [556, 344], [470, 348]], '#2e2850');
  poly(c, [[466, 312], [512, 306], [528, 322], [486, 330]], '#3c3464');
  // rotating beam
  const ang = Math.sin(t * 0.55) * 0.5 - 0.12;
  c.save();
  c.translate(492, 166); c.rotate(ang);
  const g = c.createLinearGradient(0, 0, -300, 0);
  g.addColorStop(0, 'rgba(255,236,170,0.5)');
  g.addColorStop(1, 'rgba(255,236,170,0)');
  c.fillStyle = g;
  poly(c, [[0, -7], [-300, -52], [-300, 52], [0, 7]], null);
  c.fill();
  c.restore();
  // tower; difference 2: red stripes become teal
  const stripe = changed ? '#1f9e9a' : '#d64541';
  const tower = [[470, 316], [514, 316], [506, 182], [478, 182]];
  poly(c, tower, '#f4ead8');
  c.save();
  c.beginPath();
  tower.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath(); c.clip();
  rect(c, 466, 196, 52, 26, stripe);
  rect(c, 466, 248, 52, 26, stripe);
  rect(c, 466, 298, 52, 20, stripe);
  rect(c, 500, 182, 16, 134, 'rgba(70,50,90,0.18)');
  c.restore();
  roundRect(c, 486, 278, 12, 20, 6, '#43304e');
  rect(c, 472, 176, 40, 8, '#43304e'); // gallery
  glow(c, 492, 164, 40, '#ffe9a8', 0.75);
  roundRect(c, 480, 150, 24, 26, 4, '#ffe9a8');
  line(c, 492, 150, 492, 176, '#43304e', 3);
  poly(c, [[474, 150], [510, 150], [492, 128]], '#43304e');
  circle(c, 492, 124, 4, '#ffd166');
}

function drawSailboat(c, x, y, s, sailColour, t) {
  const bob = Math.sin(t * 1.5 + x) * 3 * s;
  const rock = Math.sin(t * 1.1 + x) * 0.03;
  c.save();
  c.translate(x, y + bob); c.rotate(rock); c.scale(s, s);
  ellipse(c, 0, 26, 52, 7, 'rgba(255,255,255,0.16)');
  poly(c, [[-46, 6], [46, 6], [32, 26], [-32, 26]], '#5a3d55');
  rect(c, -46, 0, 92, 8, '#7a4a63');
  line(c, 0, 2, 0, -112, '#3c2c50', 4);
  poly(c, [[4, -108], [4, -6], [52, -6]], sailColour); // main sail
  poly(c, [[-4, -96], [-4, -6], [-40, -6]], '#fdf6e3'); // jib
  poly(c, [[0, -112], [26, -104], [0, -96]], '#ffd166'); // pennant
  circle(c, -18, -2, 6, '#2c2447'); // sailor
  rect(c, -23, 2, 10, 8, '#2c2447');
  c.restore();
}

function drawRowboat(c, x, y, t) {
  const bob = Math.sin(t * 1.7 + 3) * 2.5;
  c.save(); c.translate(x, y + bob); c.rotate(Math.sin(t * 1.2) * 0.025);
  ellipse(c, 0, 18, 44, 6, 'rgba(255,255,255,0.14)');
  poly(c, [[-42, 0], [42, 0], [30, 16], [-30, 16]], '#8a5a44');
  rect(c, -42, -5, 84, 7, '#a9714f');
  line(c, 8, -4, 44, 12, '#6e4630', 4); // oar
  circle(c, -12, -14, 7, '#f2c49b'); // rower
  poly(c, [[-20, -16], [-4, -16], [-12, -26]], '#d64541'); // cap
  roundRect(c, -19, -8, 15, 12, 5, '#2f6f8f');
  c.restore();
}

function drawDock(c, changed, t) {
  // foreground jetty
  poly(c, [[0, 472], [0, 440], [308, 428], [330, 472]], '#4a3550');
  for (let i = 0; i < 7; i++) {
    line(c, 6 + i * 46, 442 - i * 1.6, 26 + i * 46, 472, 'rgba(20,14,36,0.5)', 3);
  }
  line(c, 0, 441, 310, 429, '#6b4a63', 5);
  rect(c, 36, 414, 10, 30, '#3c2c50');
  rect(c, 262, 402, 10, 30, '#3c2c50');
  // crates and a barrel
  roundRect(c, 196, 398, 40, 34, 4, '#8a5a44');
  line(c, 196, 398, 236, 432, 'rgba(60,36,24,0.6)', 3);
  line(c, 236, 398, 196, 432, 'rgba(60,36,24,0.6)', 3);
  roundRect(c, 240, 410, 30, 24, 4, '#a9714f');
  ellipse(c, 66, 404, 15, 6, '#a9714f');
  rect(c, 51, 404, 30, 30, '#8a5a44');
  ellipse(c, 66, 434, 15, 6, '#6e4630');
  line(c, 51, 414, 81, 414, '#43304e', 3);
  line(c, 51, 426, 81, 426, '#43304e', 3);
  // coiled rope
  c.beginPath(); c.arc(292, 440, 13, 0, Math.PI * 2);
  c.strokeStyle = '#c9a86a'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(292, 440, 6, 0, Math.PI * 2); c.stroke();
  // difference 7: the harbour cat
  if (!changed) drawCat(c, 148, 434, t);
  // lamp post on the jetty
  rect(c, 118, 384, 6, 52, '#2c2447');
  glow(c, 121, 376, 34, '#ffd9a0', 0.65);
  circle(c, 121, 376, 9, '#ffe9a8');
  poly(c, [[108, 370], [134, 370], [121, 356]], '#2c2447');
}

function drawCat(c, x, y, t) {
  const tail = Math.sin(t * 2.2) * 6;
  c.save(); c.translate(x, y);
  ellipse(c, 0, -12, 17, 15, '#241f42'); // body
  circle(c, 12, -30, 11, '#241f42'); // head
  poly(c, [[4, -38], [8, -50], [13, -39]], '#241f42'); // ears
  poly(c, [[14, -40], [20, -50], [22, -38]], '#241f42');
  c.beginPath(); // tail
  c.moveTo(-14, -6);
  c.quadraticCurveTo(-30, -14, -26 + tail, -34);
  c.strokeStyle = '#241f42'; c.lineWidth = 6; c.lineCap = 'round'; c.stroke();
  circle(c, 16, -31, 2, '#ffd166'); // eye
  ellipse(c, 6, 1, 16, 4, 'rgba(0,0,0,0.25)');
  c.restore();
}

// ---------------------------------------------------------------- village
function drawVillage(c, changed, t) {
  vGradient(c, 0, 0, SCENE_W, 330, [[0, '#a8c8ec'], [0.55, '#d9e6f5'], [1, '#f7e3d3']]);
  // difference 1: cloud covers the sun
  glow(c, 88, 68, 66, '#fff2b8', 0.8);
  circle(c, 88, 68, 30, '#ffdf7e');
  circle(c, 88, 68, 24, '#ffeeb0');
  if (changed) cloud(c, 88, 74, 1.05, '#eef3fa', 0.98);
  cloud(c, 300, 56, 0.8, '#ffffff', 0.85);
  cloud(c, 500, 92, 0.65, '#ffffff', 0.8);
  bird(c, 410, 70, 13, '#5a6b8a', t, 1);
  bird(c, 452, 92, 11, '#5a6b8a', t, 3);

  // mountains with snowy caps
  poly(c, [[-20, 330], [90, 170], [210, 330]], '#8fa8c8');
  poly(c, [[62, 212], [90, 170], [120, 214], [104, 204], [90, 220], [76, 204]], '#ffffff');
  poly(c, [[330, 330], [470, 150], [620, 330]], '#7e9cc2');
  poly(c, [[432, 198], [470, 150], [510, 200], [490, 188], [470, 206], [450, 188]], '#ffffff');
  poly(c, [[150, 330], [280, 210], [400, 330]], '#9db4d4');
  poly(c, [[252, 242], [280, 210], [310, 244], [294, 234], [280, 248], [266, 234]], '#ffffff');

  // snowy ground and frozen pond
  vGradient(c, 0, 318, SCENE_W, 154, [[0, '#f4f8fd'], [1, '#d7e6f5']]);
  ellipse(c, 300, 428, 150, 34, '#bcd9f2');
  ellipse(c, 300, 424, 138, 29, '#cfe6f8');
  const rnd = seeded(55);
  for (let i = 0; i < 14; i++) {
    const x = 190 + rnd() * 220, y = 408 + rnd() * 36;
    line(c, x, y, x + 16 + rnd() * 26, y, 'rgba(255,255,255,0.75)', 2.5);
  }
  // path to the cabin door
  poly(c, [[128, 472], [150, 472], [146, 344], [136, 344]], '#e3edf8');

  drawCabin(c, changed, t);
  drawSmallCabin(c, t);

  // big decorated pine; difference 3: star on top
  pine(c, 336, 348, 215, '#2e6b4f', '#eaf4fb');
  const baubles = ['#e4572e', '#ffd166', '#ff8fa3', '#8fd6ff'];
  const brnd = seeded(31);
  for (let i = 0; i < 16; i++) {
    const y = 190 + brnd() * 140;
    const spread = (y - 150) * 0.24;
    const x = 336 + (brnd() - 0.5) * spread * 2;
    const tw = 0.65 + 0.35 * Math.sin(t * 3.4 + i * 1.9);
    c.save(); c.globalAlpha = tw;
    glow(c, x, y, 11, baubles[i % 4], 0.55);
    circle(c, x, y, 4, baubles[i % 4]);
    c.restore();
  }
  if (!changed) {
    glow(c, 336, 142, 30, '#ffd166', 0.8);
    drawStar(c, 336, 142, 15, '#ffd166');
  }
  pine(c, 44, 360, 120, '#35755a', '#eaf4fb');
  pine(c, 572, 356, 132, '#2e6b4f', '#eaf4fb');
  pine(c, 262, 344, 84, '#3a7d60', '#eaf4fb');

  // fence
  for (let i = 0; i < 6; i++) {
    const x = 356 + i * 26;
    rect(c, x, 352, 7, 30, '#8a6a4f');
    poly(c, [[x, 352], [x + 7, 352], [x + 3.5, 344]], '#8a6a4f');
    rect(c, x - 2, 350, 11, 5, '#ffffff');
  }
  line(c, 352, 362, 492, 362, '#8a6a4f', 4);

  drawSnowman(c, changed, t);

  // difference 6: red sled on the pond
  if (!changed) drawSled(c, 292, 416);

  // difference 7: street lamp on or off
  rect(c, 525, 272, 6, 92, '#3a4a63');
  line(c, 528, 272, 528, 258, '#3a4a63', 5);
  if (!changed) glow(c, 528, 250, 42, '#ffd9a0', 0.85);
  roundRect(c, 516, 236, 24, 28, 6, changed ? '#93a7c2' : '#ffe9a8');
  poly(c, [[512, 238], [544, 238], [528, 222]], '#3a4a63');
  ellipse(c, 528, 366, 30, 6, 'rgba(120,150,190,0.35)');

  // falling snow
  const srnd = seeded(2024);
  c.save(); c.fillStyle = '#ffffff';
  for (let i = 0; i < 70; i++) {
    const x = (srnd() * SCENE_W + Math.sin(t + i) * 8 + SCENE_W) % SCENE_W;
    const y = (srnd() * SCENE_H + t * (14 + (i % 5) * 5)) % SCENE_H;
    c.globalAlpha = 0.35 + srnd() * 0.55;
    circle(c, x, y, 1.4 + srnd() * 2.2, '#ffffff');
  }
  c.restore();
  // v3 extra differences 8-10
  rect(c, 439, 274, 26, 8, changed ? '#2f6fd0' : '#ffd166');
  if (changed) { ellipse(c, 200, 438, 16, 11, '#8a5a44'); circle(c, 214, 430, 8, '#d64541'); poly(c, [[221, 430], [232, 433], [221, 436]], '#f2a65a'); }
  circle(c, 336, 250, 11, changed ? '#ff7fae' : '#ffd166'); circle(c, 332, 246, 4, '#ffffff');
}

function drawStar(c, x, y, r, fill) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath();
  c.fillStyle = fill; c.fill();
}

function drawCabin(c, changed, t) {
  // log walls
  roundRect(c, 92, 246, 156, 102, 6, '#8a5a44');
  for (let i = 0; i < 6; i++) line(c, 94, 262 + i * 15, 246, 262 + i * 15, 'rgba(70,42,28,0.45)', 3);
  // snowy roof
  poly(c, [[78, 252], [262, 252], [170, 192]], '#6e4630');
  poly(c, [[78, 252], [262, 252], [170, 192], [150, 206], [196, 240], [112, 240]], '#ffffff');
  // chimney; difference 2: smoke puffs
  rect(c, 204, 196, 20, 40, '#7a7f8c');
  rect(c, 200, 190, 28, 10, '#ffffff');
  if (!changed) {
    for (let i = 0; i < 4; i++) {
      const u = (t * 0.24 + i * 0.25) % 1;
      const x = 214 + u * 26 + Math.sin(t * 2 + i * 2) * 4;
      const y = 182 - u * 52;
      c.save(); c.globalAlpha = 0.75 * (1 - u);
      circle(c, x, y, 8 + u * 13, '#f2f6fb');
      c.restore();
    }
  }
  // windows with warm light
  const win = (x, y) => {
    glow(c, x + 14, y + 16, 30, '#ffca7a', 0.55);
    roundRect(c, x, y, 28, 32, 4, '#ffd166');
    line(c, x + 14, y, x + 14, y + 32, 'rgba(110,70,40,0.7)', 3);
    line(c, x, y + 16, x + 28, y + 16, 'rgba(110,70,40,0.7)', 3);
    rect(c, x - 3, y - 6, 34, 7, '#ffffff');
  };
  win(104, 268);
  win(196, 268);
  // difference 4: door colour and wreath
  roundRect(c, 124, 276, 36, 72, 14, changed ? '#1f7a8c' : '#c0392b');
  line(c, 142, 278, 142, 346, 'rgba(0,0,0,0.25)', 3);
  circle(c, 152, 314, 3.4, '#ffd166');
  if (!changed) {
    c.beginPath(); c.arc(142, 296, 11, 0, Math.PI * 2);
    c.strokeStyle = '#2e6b4f'; c.lineWidth = 7; c.stroke();
    circle(c, 134, 288, 3, '#e4572e'); circle(c, 150, 290, 3, '#e4572e'); circle(c, 142, 306, 3, '#ffd166');
  }
  // gift boxes by the door
  roundRect(c, 168, 322, 26, 24, 3, '#e4572e');
  line(c, 181, 322, 181, 346, '#ffd166', 4);
  roundRect(c, 196, 330, 20, 17, 3, '#2f6f8f');
  line(c, 206, 330, 206, 347, '#ffffff', 3);
  ellipse(c, 170, 352, 96, 9, 'rgba(120,150,190,0.3)');
}

function drawSmallCabin(c, t) {
  roundRect(c, 472, 300, 84, 56, 5, '#96684c');
  poly(c, [[462, 304], [566, 304], [514, 262]], '#6e4630');
  poly(c, [[462, 304], [566, 304], [514, 262], [500, 274], [534, 296], [486, 296]], '#ffffff');
  glow(c, 514, 326, 26, '#ffca7a', 0.5);
  roundRect(c, 500, 312, 28, 28, 4, '#ffd166');
  line(c, 514, 312, 514, 340, 'rgba(110,70,40,0.7)', 3);
  roundRect(c, 532, 318, 18, 38, 8, '#5a4030');
}

function drawSnowman(c, changed, t) {
  const x = 452;
  ellipse(c, x, 424, 46, 9, 'rgba(120,150,190,0.35)');
  for (const [cy, r] of [[392, 34], [340, 25], [300, 18]]) {
    circle(c, x, cy, r, '#ffffff');
    c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(140,170,210,0.65)'; c.lineWidth = 2.5; c.stroke();
  }
  // stick arms, one waving
  const wave = Math.sin(t * 2.4) * 8;
  line(c, x - 20, 338, x - 52, 318, '#6e4630', 5);
  line(c, x + 20, 338, x + 50, 306 + wave, '#6e4630', 5);
  line(c, x + 50, 306 + wave, x + 60, 292 + wave, '#6e4630', 3.5);
  // face
  circle(c, x - 6, 296, 2.6, '#2c3444');
  circle(c, x + 6, 296, 2.6, '#2c3444');
  poly(c, [[x, 300], [x + 22, 304], [x, 307]], '#e8842e'); // carrot nose
  c.beginPath(); c.arc(x, 306, 8, 0.25, Math.PI - 0.25);
  c.strokeStyle = '#2c3444'; c.lineWidth = 2.4; c.stroke();
  // hat
  rect(c, x - 20, 282, 40, 6, '#2c3444');
  rect(c, x - 13, 256, 26, 27, '#2c3444');
  rect(c, x - 13, 274, 26, 8, '#c0392b');
  // difference 5: scarf colour
  const scarf = changed ? '#2f6fd0' : '#d64541';
  roundRect(c, x - 19, 312, 38, 13, 6, scarf);
  roundRect(c, x + 6, 322, 13, 30, 5, scarf);
  line(c, x + 8, 346, x + 17, 346, 'rgba(255,255,255,0.6)', 3);
  circle(c, x, 348, 3.4, '#2c3444');
  circle(c, x, 364, 3.4, '#2c3444');
}

function drawSled(c, x, y) {
  c.save(); c.translate(x, y);
  ellipse(c, 0, 14, 52, 7, 'rgba(120,150,190,0.35)');
  // runners
  c.beginPath();
  c.moveTo(-48, 8); c.lineTo(38, 8); c.quadraticCurveTo(56, 8, 54, -6);
  c.strokeStyle = '#8a6a4f'; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
  line(c, -34, 8, -34, -4, '#8a6a4f', 5);
  line(c, 26, 8, 26, -4, '#8a6a4f', 5);
  // red slats
  for (let i = 0; i < 4; i++) roundRect(c, -46 + i * 4, -12 + i * 0, 92 - i * 8, 6, 3, i % 2 ? '#c0392b' : '#d64541');
  roundRect(c, -46, -12, 92, 7, 3, '#d64541');
  roundRect(c, -40, -5, 80, 6, 3, '#b83a34');
  // rope and a wrapped present riding along
  c.beginPath(); c.moveTo(48, -8); c.quadraticCurveTo(72, -2, 84, 8);
  c.strokeStyle = '#c9a86a'; c.lineWidth = 3.5; c.stroke();
  roundRect(c, -18, -38, 34, 27, 3, '#2f6f8f');
  line(c, -1, -38, -1, -11, '#ffd166', 5);
  line(c, -18, -25, 16, -25, '#ffd166', 5);
  c.restore();
}

// ---------------------------------------------------------------- oasis
function drawOasis(c, changed, t) {
  vGradient(c, 0, 0, SCENE_W, 300, [[0, '#7a4a8c'], [0.45, '#d96f5a'], [0.8, '#f2a65a'], [1, '#f7c873']]);
  stars(c, 87, 40, SCENE_W, 110, t);
  // difference 2: the sun shrinks
  const sunR = changed ? 30 : 52;
  glow(c, 438, 84, sunR * 2.6, '#ffdf9e', 0.65);
  circle(c, 438, 84, sunR, '#ffe3a3');
  circle(c, 438, 84, sunR * 0.82, '#fff0c0');
  cloud(c, 180, 64, 0.8, '#a85f7e', 0.65);
  cloud(c, 540, 150, 0.6, '#c97a72', 0.55);
  bird(c, 300, 76, 14, '#4a2c50', t, 0);
  bird(c, 348, 98, 12, '#4a2c50', t, 2);

  // dunes
  poly(c, [[0, 300], [120, 238], [300, 282], [470, 232], [600, 286], [600, 472], [0, 472]], '#e8a869');
  poly(c, [[0, 352], [160, 300], [360, 344], [600, 306], [600, 472], [0, 472]], '#dd9257');
  poly(c, [[0, 472], [0, 408], [220, 376], [460, 410], [600, 392], [600, 472]], '#cf7f4a');
  // dune ridge highlights
  c.save(); c.strokeStyle = 'rgba(255,230,190,0.55)'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.moveTo(120, 238); c.quadraticCurveTo(300, 282, 470, 232); c.stroke();
  c.beginPath(); c.moveTo(160, 300); c.quadraticCurveTo(360, 344, 600, 306); c.stroke();
  c.restore();

  drawTent(c, changed, t);
  drawPalm(c, 118, 372, 1.15, changed, t); // difference 1: coconuts
  drawPalm(c, 64, 396, 0.8, false, t + 1.5, true);
  drawCamel(c, changed, t);

  // oasis pool
  ellipse(c, 236, 424, 132, 36, '#8a5a3d');
  ellipse(c, 236, 420, 124, 32, '#3d9db8');
  ellipse(c, 236, 416, 112, 27, '#55bcd4');
  const rnd = seeded(64);
  for (let i = 0; i < 16; i++) {
    const x = 140 + rnd() * 200, y = 402 + rnd() * 34;
    const drift = Math.sin(t * 1.6 + i * 2.3) * 4;
    c.save(); c.globalAlpha = 0.3 + rnd() * 0.35;
    line(c, x + drift, y, x + drift + 14 + rnd() * 22, y, '#d8f6ff', 2.5);
    c.restore();
  }
  // lily pads; difference 6: flower colour
  const lily = (x, y, s) => {
    ellipse(c, x, y, 17 * s, 7 * s, '#2e8b6e');
    poly(c, [[x, y], [x + 17 * s, y - 4 * s], [x + 17 * s, y + 3 * s]], '#55bcd4');
  };
  lily(168, 428, 1); lily(308, 434, 0.85); lily(252, 418, 1.1);
  const petal = changed ? '#ffffff' : '#ff7fae';
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    ellipse(c, 252 + Math.cos(ang) * 10, 412 + Math.sin(ang) * 5, 10, 6.5, petal, ang);
  }
  circle(c, 252, 412, 5, '#ffd166');
  // reeds and grass tufts
  const grass = (x, y, s, col) => {
    for (let i = -2; i <= 2; i++) {
      c.beginPath();
      c.moveTo(x + i * 4 * s, y);
      c.quadraticCurveTo(x + i * 7 * s, y - 18 * s, x + i * 10 * s + Math.sin(t * 2 + x) * 2, y - 30 * s);
      c.strokeStyle = col; c.lineWidth = 3 * s; c.lineCap = 'round'; c.stroke();
    }
  };
  grass(120, 430, 1, '#3f9e6e'); grass(352, 438, 0.9, '#3f9e6e');
  grass(420, 452, 0.8, '#c98a4a'); grass(40, 458, 0.9, '#c98a4a'); grass(560, 458, 0.85, '#c98a4a');

  // difference 5: lantern on a post by the pool
  rect(c, 173, 368, 6, 58, '#6e4630');
  line(c, 176, 368, 176, 354, '#6e4630', 5);
  if (!changed) glow(c, 176, 366, 44, '#ffd9a0', 0.85);
  roundRect(c, 163, 352, 26, 30, 6, changed ? '#8a7a68' : '#ffe9a8');
  line(c, 176, 352, 176, 382, 'rgba(110,70,40,0.7)', 3);
  poly(c, [[159, 354], [193, 354], [176, 338]], '#6e4630');

  // clay pots
  const pot = (x, y, s, col) => {
    ellipse(c, x, y, 16 * s, 18 * s, col);
    rect(c, x - 8 * s, y - 24 * s, 16 * s, 9 * s, col);
    ellipse(c, x, y - 24 * s, 9 * s, 3.5 * s, '#8a4a3d');
    line(c, x - 14 * s, y - 4 * s, x + 14 * s, y - 4 * s, 'rgba(255,240,210,0.65)', 3 * s);
  };
  pot(404, 428, 1, '#b85c48');
  pot(436, 438, 0.75, '#c9714f');

  drawCactus(c, changed, t);
  // scattered stones and desert flowers
  const srnd = seeded(17);
  for (let i = 0; i < 10; i++) {
    const x = 30 + srnd() * 540, y = 428 + srnd() * 36;
    ellipse(c, x, y, 6 + srnd() * 9, 4 + srnd() * 4, '#a9714f');
  }
  for (let i = 0; i < 8; i++) {
    const x = 40 + srnd() * 520, y = 436 + srnd() * 28;
    circle(c, x, y, 3.4, i % 2 ? '#ff8fa3' : '#ffd166');
    line(c, x, y + 3, x, y + 10, '#3f9e6e', 2);
  }
  // v3 extra differences 8-10
  if (changed) { ellipse(c, 250, 304, 22, 13, '#fdf3d0'); circle(c, 268, 292, 10, '#fdf3d0'); poly(c, [[277, 292], [290, 296], [277, 300]], '#f2a65a'); circle(c, 270, 290, 2.4, '#17304a'); }
  ellipse(c, 404, 428, 16, 18, changed ? '#2f6f8f' : '#b85c48');
  if (!changed) bird(c, 92, 210, 16, '#4a2c50', t, 1);
}

function drawPalm(c, x, baseY, s, changed, t, plain = false) {
  const sway = Math.sin(t * 0.9 + x) * 4;
  const topX = x + 26 * s + sway, topY = baseY - 218 * s;
  // curved trunk in segments
  c.save();
  c.strokeStyle = '#8a5a44'; c.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const u0 = i / 7, u1 = (i + 1) / 7;
    const px = (u) => x + (topX - x) * u * u;
    const py = (u) => baseY + (topY - baseY) * u;
    c.lineWidth = (15 - i * 1.4) * s;
    c.beginPath(); c.moveTo(px(u0), py(u0)); c.lineTo(px(u1), py(u1)); c.stroke();
  }
  c.restore();
  // fronds
  for (let i = 0; i < 8; i++) {
    const ang = -Math.PI * 0.92 + (i / 7) * Math.PI * 0.95;
    const len = (86 + (i % 3) * 14) * s;
    const ex = topX + Math.cos(ang) * len;
    const ey = topY + Math.sin(ang) * len * 0.55 + 34 * s;
    const mx = topX + Math.cos(ang) * len * 0.55;
    const my = topY + Math.sin(ang) * len * 0.62 - 16 * s;
    c.beginPath();
    c.moveTo(topX, topY);
    c.quadraticCurveTo(mx, my, ex, ey);
    c.strokeStyle = i % 2 ? '#2e8b5e' : '#37a06b';
    c.lineWidth = 7 * s; c.lineCap = 'round'; c.stroke();
  }
  // difference 1: coconuts under the crown
  if (plain || !changed) {
    circle(c, topX - 13 * s, topY + 13 * s, 10 * s, '#6e4630');
    circle(c, topX + 12 * s, topY + 15 * s, 10 * s, '#7d5138');
    circle(c, topX, topY + 22 * s, 10 * s, '#6e4630');
    circle(c, topX - 16 * s, topY + 9 * s, 3 * s, '#a9714f');
  }
  ellipse(c, x + 8 * s, baseY + 4, 42 * s, 7 * s, 'rgba(140,80,40,0.35)');
}

function drawTent(c, changed, t) {
  const x = 478, base = 356;
  ellipse(c, x, base + 6, 86, 10, 'rgba(140,80,40,0.35)');
  // striped canvas
  poly(c, [[x - 78, base], [x + 78, base], [x, base - 118]], '#e8d3ae');
  c.save();
  c.beginPath();
  c.moveTo(x - 78, base); c.lineTo(x + 78, base); c.lineTo(x, base - 118); c.closePath(); c.clip();
  for (let i = 0; i < 6; i++) {
    if (i % 2) rect(c, x - 78 + i * 26, base - 122, 26, 126, '#c9714f');
  }
  rect(c, x + 30, base - 122, 60, 126, 'rgba(120,60,40,0.16)');
  c.restore();
  // doorway with warm light
  glow(c, x, base - 34, 44, '#ffd9a0', 0.5);
  poly(c, [[x - 24, base], [x + 24, base], [x, base - 72]], '#5a3428');
  poly(c, [[x - 15, base], [x + 15, base], [x, base - 58]], '#ffca7a');
  // guy ropes and pegs
  line(c, x - 62, base - 40, x - 98, base + 2, 'rgba(90,52,40,0.8)', 2.5);
  line(c, x + 62, base - 40, x + 98, base + 2, 'rgba(90,52,40,0.8)', 2.5);
  // difference 3: flag on the tent pole
  line(c, x, base - 118, x, base - 152, '#6e4630', 4);
  if (!changed) {
    const wave = Math.sin(t * 5) * 4;
    poly(c, [[x, base - 152], [x + 38, base - 143 + wave], [x, base - 132]], '#d64541');
    circle(c, x + 13, base - 142 + wave * 0.4, 4.5, '#ffd166');
  }
  circle(c, x, base - 154, 4, '#ffd166');
}

function drawCamel(c, changed, t) {
  const x = 322, ground = 402;
  const breathe = Math.sin(t * 1.6) * 1.6;
  ellipse(c, x, ground + 6, 78, 9, 'rgba(140,80,40,0.4)');
  c.save(); c.translate(x, ground);
  // legs
  c.strokeStyle = '#b87a4e'; c.lineCap = 'round'; c.lineWidth = 11;
  line(c, -42, -52, -46, -4, '#b87a4e', 11);
  line(c, -26, -52, -20, -4, '#a9714f', 11);
  line(c, 38, -52, 44, -4, '#b87a4e', 11);
  line(c, 54, -52, 50, -4, '#a9714f', 11);
  ellipse(c, -46, -2, 10, 4, '#8a5a44'); ellipse(c, 46, -2, 10, 4, '#8a5a44');
  // body and hump
  ellipse(c, 0, -72 + breathe, 62, 34, '#c98a5a');
  ellipse(c, -6, -102 + breathe, 30, 24, '#c98a5a');
  // neck and head
  c.beginPath();
  c.moveTo(48, -88 + breathe);
  c.quadraticCurveTo(78, -118, 74, -146 + breathe);
  c.strokeStyle = '#c98a5a'; c.lineWidth = 21; c.stroke();
  ellipse(c, 84, -150 + breathe, 19, 12, '#c98a5a', -0.25);
  ellipse(c, 99, -144 + breathe, 10, 7, '#b87a4e', -0.25);
  circle(c, 78, -154 + breathe, 3, '#3c2c28');
  poly(c, [[66, -160 + breathe], [70, -172 + breathe], [76, -160 + breathe]], '#b87a4e');
  // tail
  c.beginPath();
  c.moveTo(-60, -84 + breathe);
  c.quadraticCurveTo(-74, -58, -68 + Math.sin(t * 2.6) * 5, -34);
  c.strokeStyle = '#a9714f'; c.lineWidth = 6; c.stroke();
  circle(c, -68 + Math.sin(t * 2.6) * 5, -30, 6, '#6e4630');
  // difference 4: saddle blanket colour
  const blanket = changed ? '#1f7a8c' : '#c0392b';
  roundRect(c, -34, -112 + breathe, 58, 42, 8, blanket);
  roundRect(c, -34, -112 + breathe, 58, 12, 6, '#ffd166');
  for (let i = 0; i < 4; i++) {
    drawStar(c, -20 + i * 14, -86 + breathe, 5.5, 'rgba(255,240,210,0.9)');
  }
  line(c, -34, -72 + breathe, 24, -72 + breathe, 'rgba(255,240,210,0.8)', 3);
  // saddle roll and water skin
  roundRect(c, -16, -126 + breathe, 30, 15, 7, '#8a5a44');
  ellipse(c, 30, -78 + breathe, 11, 15, '#7d5138');
  c.restore();
}

function drawCactus(c, changed, t) {
  const x = 540, base = 448;
  ellipse(c, x, base + 4, 40, 7, 'rgba(140,80,40,0.4)');
  const green = '#3f8f5f', dark = '#33754e';
  roundRect(c, x - 15, base - 128, 30, 128, 15, green);
  // arms
  c.strokeStyle = green; c.lineCap = 'round'; c.lineWidth = 19;
  c.beginPath(); c.moveTo(x - 14, base - 66); c.quadraticCurveTo(x - 40, base - 66, x - 40, base - 96); c.stroke();
  c.beginPath(); c.moveTo(x + 14, base - 84); c.quadraticCurveTo(x + 38, base - 84, x + 38, base - 112); c.stroke();
  line(c, x - 5, base - 118, x - 5, base - 12, dark, 3);
  line(c, x + 6, base - 118, x + 6, base - 12, dark, 3);
  // spines
  const rnd = seeded(23);
  c.strokeStyle = 'rgba(240,255,240,0.75)'; c.lineWidth = 1.8;
  for (let i = 0; i < 22; i++) {
    const sx = x - 12 + rnd() * 24, sy = base - 118 + rnd() * 108;
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + 4, sy - 4); c.stroke();
  }
  // difference 7: a flower blooms on the right arm
  if (changed) {
    const fx = x + 38, fy = base - 118;
    glow(c, fx, fy, 26, '#ff8fa3', 0.55);
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2 + Math.sin(t * 2) * 0.05;
      ellipse(c, fx + Math.cos(ang) * 9, fy + Math.sin(ang) * 9, 9, 6, '#ff7fae', ang);
    }
    circle(c, fx, fy, 6, '#ffd166');
  } else {
    circle(c, x + 38, base - 116, 5, '#8fbf6e'); // closed bud
  }
}

// ---------------------------------------------------------------- coral reef
function drawReef(c, changed, t) {
  vGradient(c, 0, 0, SCENE_W, SCENE_H, [[0, '#7fd4e8'], [0.4, '#2e9db8'], [0.75, '#146b8a'], [1, '#0b4a68']]);
  // sun rays through the water
  c.save();
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 105 + Math.sin(t * 0.7 + i) * 10;
    c.globalAlpha = 0.10 + 0.05 * Math.sin(t + i * 2);
    poly(c, [[x, 0], [x + 42, 0], [x + 110, 340], [x + 30, 340]], '#ffffff');
  }
  c.restore();
  // distant reef silhouettes
  poly(c, [[0, 472], [0, 330], [90, 290], [180, 345], [260, 472]], 'rgba(8,70,95,0.55)');
  poly(c, [[600, 472], [600, 310], [505, 275], [420, 340], [350, 472]], 'rgba(8,70,95,0.5)');
  // sandy floor
  ellipse(c, 300, 505, 380, 95, '#e8d29a');
  ellipse(c, 120, 478, 190, 42, '#f0dcab');
  ellipse(c, 500, 482, 200, 46, '#e2c98e');
  const rnd = seeded(61);
  for (let i = 0; i < 60; i++) {
    c.save(); c.globalAlpha = 0.25 + rnd() * 0.4;
    circle(c, rnd() * 600, 425 + rnd() * 45, 1.6 + rnd() * 2.4, '#c9a86a');
    c.restore();
  }
  // bubbles rising
  for (let i = 0; i < 26; i++) {
    const bx = (i * 67 + 30) % 600;
    const by = 460 - ((t * 26 + i * 53) % 440);
    c.save(); c.globalAlpha = 0.5;
    c.beginPath(); c.arc(bx + Math.sin(t * 2 + i) * 5, by, 2.5 + (i % 4), 0, Math.PI * 2);
    c.strokeStyle = '#dff6ff'; c.lineWidth = 1.6; c.stroke();
    c.restore();
  }

  // difference 3: the jellyfish drifts away
  if (!changed) {
    const jx = 528, jy = 96 + Math.sin(t * 1.4) * 7;
    glow(c, jx, jy, 44, '#ffb3d9', 0.45);
    c.beginPath(); c.arc(jx, jy, 27, Math.PI, 0); c.closePath();
    c.fillStyle = 'rgba(255,158,205,0.9)'; c.fill();
    c.beginPath(); c.arc(jx, jy - 6, 17, Math.PI, 0); c.closePath();
    c.fillStyle = 'rgba(255,205,232,0.9)'; c.fill();
    c.strokeStyle = 'rgba(255,158,205,0.85)'; c.lineWidth = 4; c.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(jx + i * 11, jy + 2);
      c.quadraticCurveTo(jx + i * 11 + Math.sin(t * 3 + i) * 8, jy + 26, jx + i * 11, jy + 48);
      c.stroke();
    }
    circle(c, jx - 8, jy - 12, 3, '#7a2d57'); circle(c, jx + 8, jy - 12, 3, '#7a2d57');
  }

  // difference 2: the big fish changes colour
  drawFish(c, 368 + Math.sin(t * 1.1) * 8, 122, 1.25, changed ? '#8b5cf6' : '#ff8c42', '#ffd166', t);
  drawFish(c, 268, 78, 0.62, '#ffd166', '#ff8c42', t + 2);
  drawFish(c, 452, 196, 0.72, '#4cc9f0', '#ffffff', t + 4);
  drawFish(c, 96, 206, 0.55, '#ff6b9d', '#ffd6e7', t + 1);

  // difference 1: the turtle's shell pattern changes
  drawTurtle(c, 158 + Math.sin(t * 0.8) * 6, 148 + Math.cos(t * 1.1) * 5, changed, t);

  // difference 7: the seahorse changes colour
  drawSeahorse(c, 84, 300 + Math.sin(t * 1.6) * 5, changed ? '#ffd166' : '#ff6b9d');

  drawSeaweed(c, 36, 452, 120, '#1d8a5f', t);
  drawSeaweed(c, 566, 458, 140, '#177a54', t + 2);
  drawSeaweed(c, 318, 462, 86, '#23a06b', t + 4);
  // difference 6: a pink coral branch is missing
  drawCoral(c, 238, 452, '#ff7fae', 1);
  if (!changed) drawCoral(c, 292, 458, '#ffb3d9', 0.8);
  drawCoral(c, 520, 452, '#ff9e5e', 0.9);
  drawCoral(c, 168, 462, '#c084fc', 0.7);

  // difference 5: the starfish changes colour
  drawStarfish(c, 118, 428, changed ? '#4cc9f0' : '#ff8c42', t);
  drawStarfish(c, 392, 444, '#ff6b9d', t + 3);

  // difference 4: the treasure chest opens
  drawChest(c, 468, 402, changed, t);
  // shells
  ellipse(c, 330, 452, 15, 9, '#ffd6e7'); ellipse(c, 205, 444, 12, 7, '#fff1d6');
  ellipse(c, 545, 440, 13, 8, '#d6f0ff');
  // v3 extra differences 8-10
  ellipse(c, 330, 452, 15, 9, changed ? '#8fd6ff' : '#ffd6e7');
  if (changed) drawFish(c, 470, 180, 0.55, '#ffd166', '#ff8c42', t);
  if (!changed) { c.save(); c.strokeStyle = '#dff6ff'; c.lineWidth = 2.4; c.beginPath(); c.arc(210, 250, 20, 0, Math.PI * 2); c.stroke(); c.restore(); }
}

function drawFish(c, x, y, s, body, fin, t) {
  const wag = Math.sin(t * 6 + x) * 4 * s;
  c.save(); c.translate(x, y); c.scale(s, s);
  poly(c, [[-30, 0], [-52, -17 + wag], [-52, 17 + wag]], fin);
  ellipse(c, 0, 0, 34, 19, body);
  poly(c, [[-6, -16], [8, -30], [16, -14]], fin);
  poly(c, [[2, 8], [16, 22], [20, 6]], fin);
  c.save(); c.globalAlpha = 0.55;
  ellipse(c, 10, 0, 7, 17, '#ffffff'); ellipse(c, -8, 0, 6, 16, '#ffffff');
  c.restore();
  circle(c, 21, -5, 4.6, '#ffffff'); circle(c, 22, -5, 2.6, '#17304a');
  c.beginPath(); c.arc(28, 5, 6, 0.3, 1.6); c.strokeStyle = 'rgba(23,48,74,0.6)'; c.lineWidth = 2.4; c.stroke();
  c.restore();
}

function drawTurtle(c, x, y, changed, t) {
  const flap = Math.sin(t * 2.6) * 0.35;
  c.save(); c.translate(x, y);
  ellipse(c, -38, 22, 20, 9, '#3f9e6e', 0.6 + flap);
  ellipse(c, 34, 24, 20, 9, '#3f9e6e', -0.5 - flap);
  ellipse(c, -44, -14, 17, 8, '#35915f', -0.7 - flap);
  ellipse(c, 58, -8, 16, 13, '#57b87f'); // head
  circle(c, 64, -13, 3.4, '#17304a');
  c.beginPath(); c.arc(66, -2, 6, 0.2, 1.5); c.strokeStyle = 'rgba(23,48,74,0.55)'; c.lineWidth = 2.2; c.stroke();
  ellipse(c, 0, 0, 56, 38, changed ? '#8a5a3b' : '#2e8b6e');
  ellipse(c, 0, -3, 46, 30, changed ? '#a9714b' : '#3aa87f');
  const spots = [[-26, -12], [0, -18], [26, -10], [-14, 8], [16, 10], [0, -2]];
  for (const [sx, sy] of spots) {
    ellipse(c, sx, sy, 11, 8, changed ? '#ffd166' : '#1f6b4f');
  }
  c.restore();
}

function drawSeahorse(c, x, y, colour) {
  c.save(); c.translate(x, y);
  c.strokeStyle = colour; c.lineCap = 'round'; c.lineWidth = 13;
  c.beginPath(); c.moveTo(0, -34);
  c.quadraticCurveTo(16, -16, 8, 6);
  c.quadraticCurveTo(2, 26, -12, 30);
  c.quadraticCurveTo(-26, 33, -22, 18);
  c.stroke();
  circle(c, 4, -40, 12, colour);
  poly(c, [[12, -44], [30, -38], [12, -33]], colour); // snout
  poly(c, [[-6, -50], [2, -64], [8, -49]], colour); // crest
  poly(c, [[-8, -8], [-26, -16], [-12, 4]], colour); // fin
  circle(c, 8, -43, 2.8, '#17304a');
  c.restore();
}

function drawSeaweed(c, x, base, h, colour, t) {
  c.strokeStyle = colour; c.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    c.lineWidth = 9 - Math.abs(i) * 2;
    c.beginPath(); c.moveTo(x + i * 13, base);
    c.quadraticCurveTo(x + i * 13 + Math.sin(t * 1.8 + i + x) * 13, base - h * 0.55,
      x + i * 13 + Math.sin(t * 1.8 + i * 2 + x) * 19, base - h);
    c.stroke();
  }
}

function drawCoral(c, x, base, colour, s) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.strokeStyle = colour; c.lineCap = 'round';
  const branch = (bx, by, len, ang, w) => {
    c.lineWidth = w;
    const ex = bx + Math.sin(ang) * len, ey = by - Math.cos(ang) * len;
    c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
    circle(c, ex, ey, w * 0.62, colour);
    if (len > 26) { branch(ex, ey, len * 0.68, ang - 0.5, w * 0.75); branch(ex, ey, len * 0.62, ang + 0.55, w * 0.7); }
  };
  branch(0, 0, 52, 0, 13);
  branch(-16, 0, 38, -0.45, 10);
  branch(17, 0, 42, 0.42, 10);
  c.restore();
}

function drawStarfish(c, x, y, colour, t) {
  c.save(); c.translate(x, y); c.rotate(Math.sin(t * 0.8 + x) * 0.06);
  for (let i = 0; i < 5; i++) {
    const ang = -Math.PI / 2 + (i / 5) * Math.PI * 2;
    ellipse(c, Math.cos(ang) * 15, Math.sin(ang) * 15, 17, 9, colour, ang);
  }
  circle(c, 0, 0, 13, colour);
  const rnd = seeded(x);
  for (let i = 0; i < 12; i++) circle(c, (rnd() - 0.5) * 34, (rnd() - 0.5) * 34, 2.2, 'rgba(255,255,255,0.75)');
  circle(c, -4, -3, 2.4, '#17304a'); circle(c, 5, -3, 2.4, '#17304a');
  c.restore();
}

function drawChest(c, x, y, open, t) {
  ellipse(c, x, y + 42, 58, 9, 'rgba(120,85,30,0.35)');
  if (open) {
    glow(c, x, y - 6, 62, '#ffd166', 0.65);
    for (let i = 0; i < 9; i++) circle(c, x - 34 + i * 8.5, y - 8 - (i % 3) * 6, 7, '#ffd166');
    c.save(); c.translate(x - 44, y - 12); c.rotate(-0.85);
    roundRect(c, 0, -26, 88, 28, 12, '#7a4a2b');
    rect(c, 38, -26, 12, 28, '#c9a227');
    c.restore();
  } else {
    roundRect(c, x - 44, y - 38, 88, 30, 14, '#7a4a2b');
    rect(c, x - 6, y - 38, 12, 30, '#c9a227');
  }
  roundRect(c, x - 46, y - 12, 92, 52, 7, '#8a5a33');
  rect(c, x - 46, y + 8, 92, 7, '#6e4525');
  rect(c, x - 6, y - 12, 12, 52, '#c9a227');
  roundRect(c, x - 11, y - 4, 22, 24, 5, '#ffd166');
  circle(c, x, y + 5, 4.5, '#7a4a2b');
  // spilled coins
  for (let i = 0; i < 7; i++) circle(c, x - 58 + i * 9, y + 40 + (i % 2) * 4, 5, '#ffd166');
}
