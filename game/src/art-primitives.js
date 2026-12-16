// art-primitives.js — shared illustrated building blocks for every scene.
// Each helper returns an SVG string with its own shading, outline and highlight,
// so a scene assembled from forty of them reads as one hand-drawn picture.

export const SCENE_W = 640;
export const SCENE_H = 560;

const n = (v) => Math.round(v * 10) / 10;

/** Vertical two-stop gradient definition, namespaced per panel so ids never collide. */
export function skyGradient(prefix, id, top, bottom) {
  return `<linearGradient id="${prefix}-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;
}

/** Soft radial glow used behind lanterns, lamps and windows. */
export function radialGlow(prefix, id, colour) {
  return `<radialGradient id="${prefix}-${id}">
    <stop offset="0" stop-color="${colour}" stop-opacity=".85"/>
    <stop offset=".55" stop-color="${colour}" stop-opacity=".28"/>
    <stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient>`;
}

export function glowHalo(prefix, x, y, r, id = 'glow') {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${prefix}-${id})"/>`;
}

/** Deterministic pseudo-random from a seed, so both panels scatter identically. */
export function seededScatter(seed, count, fn) {
  let s = seed * 2654435761 % 4294967296;
  const next = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  let out = '';
  for (let i = 0; i < count; i++) out += fn(next(), next(), i);
  return out;
}

export function starField(seed, count, width, height, colour = '#ffe9b8') {
  return seededScatter(seed, count, (a, b, i) => {
    const r = 1 + a * 2.2, x = n(a * width), y = n(b * height);
    return i % 5 === 0
      ? `<path d="M${x} ${y - r * 2.4} L${x + r * .7} ${y - r * .7} L${x + r * 2.4} ${y} L${x + r * .7} ${y + r * .7} L${x} ${y + r * 2.4} L${x - r * .7} ${y + r * .7} L${x - r * 2.4} ${y} L${x - r * .7} ${y - r * .7} Z" fill="${colour}" opacity=".9"/>`
      : `<circle cx="${x}" cy="${y}" r="${n(r)}" fill="${colour}" opacity="${n(.35 + a * .6)}"/>`;
  });
}

export function crescentMoon(x, y, r, colour = '#ffe9a8', bite = '#1d2447') {
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>
    <circle cx="${x + r * .45}" cy="${y - r * .3}" r="${r * .88}" fill="${bite}"/>
    <circle cx="${x - r * .35}" cy="${y + r * .25}" r="${r * .14}" fill="#e8cf8a" opacity=".7"/></g>`;
}

/** A paper lantern with ribs, cap, tassel and a warm core. */
export function paperLantern(x, y, s, colour, stripe = '#fff3d6') {
  const w = 26 * s, h = 34 * s;
  let ribs = '';
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ribs += `<path d="M${n(x + f * w)} ${n(y - h / 2)} Q${n(x + f * w * 1.25)} ${y} ${n(x + f * w)} ${n(y + h / 2)}" fill="none" stroke="rgba(60,20,10,.28)" stroke-width="${n(1.6 * s)}"/>`;
  }
  return `<g>
    <line x1="${x}" y1="${n(y - h / 2 - 16 * s)}" x2="${x}" y2="${n(y - h / 2)}" stroke="#2a1c2e" stroke-width="${n(2 * s)}"/>
    <ellipse cx="${x}" cy="${y}" rx="${n(w)}" ry="${n(h / 2)}" fill="${colour}" stroke="rgba(50,18,8,.45)" stroke-width="${n(2 * s)}"/>
    <ellipse cx="${x}" cy="${y}" rx="${n(w * .62)}" ry="${n(h * .34)}" fill="${stripe}" opacity=".55"/>
    ${ribs}
    <rect x="${n(x - 9 * s)}" y="${n(y - h / 2 - 5 * s)}" width="${n(18 * s)}" height="${n(7 * s)}" rx="${n(2 * s)}" fill="#7a3b2e"/>
    <rect x="${n(x - 9 * s)}" y="${n(y + h / 2 - 2 * s)}" width="${n(18 * s)}" height="${n(7 * s)}" rx="${n(2 * s)}" fill="#7a3b2e"/>
    <path d="M${x} ${n(y + h / 2 + 5 * s)} l${n(-4 * s)} ${n(16 * s)} M${x} ${n(y + h / 2 + 5 * s)} l0 ${n(18 * s)} M${x} ${n(y + h / 2 + 5 * s)} l${n(4 * s)} ${n(16 * s)}" stroke="#e8a13c" stroke-width="${n(2.4 * s)}" stroke-linecap="round"/>
  </g>`;
}

/** Sagging string of small round festival bulbs between two points. */
export function stringLights(x1, y1, x2, y2, sag, count, palette, skipIndex = -1) {
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag;
  let bulbs = '';
  for (let i = 0; i < count; i++) {
    if (i === skipIndex) continue;
    const t = count === 1 ? .5 : i / (count - 1);
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    const c = palette[i % palette.length];
    bulbs += `<line x1="${n(x)}" y1="${n(y)}" x2="${n(x)}" y2="${n(y + 7)}" stroke="#241a30" stroke-width="2"/>
      <circle cx="${n(x)}" cy="${n(y + 13)}" r="10" fill="${c}" opacity=".22"/>
      <circle cx="${n(x)}" cy="${n(y + 13)}" r="5.5" fill="${c}" stroke="rgba(40,16,4,.4)"/>
      <circle cx="${n(x - 2)}" cy="${n(y + 11)}" r="1.8" fill="#fff8e6"/>`;
  }
  return `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="#241a30" stroke-width="2.4"/>${bulbs}`;
}

/** Striped market awning with a scalloped valance. */
export function stripedAwning(x, y, w, h, colourA, colourB, flip = false) {
  const stripes = 7, sw = w / stripes;
  let body = '', scallops = '';
  for (let i = 0; i < stripes; i++) {
    const c = i % 2 ? colourB : colourA;
    const sx = flip ? x + w - (i + 1) * sw : x + i * sw;
    body += `<path d="M${n(sx)} ${y} L${n(sx + sw)} ${y} L${n(sx + sw + (flip ? -8 : 8))} ${y + h} L${n(sx + (flip ? -8 : 8))} ${y + h} Z" fill="${c}"/>`;
    scallops += `<circle cx="${n(sx + sw / 2 + (flip ? -8 : 8))}" cy="${y + h}" r="${n(sw / 2)}" fill="${c}"/>`;
  }
  return `<g stroke="rgba(46,20,26,.35)" stroke-width="1.6">${body}${scallops}</g>
    <rect x="${x - 4}" y="${y - 7}" width="${w + 8}" height="9" rx="4" fill="#5b3a2e"/>`;
}

export function woodenCrate(x, y, w, h, tone = '#9a6a42') {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${tone}" stroke="#5f3d24" stroke-width="2.4"/>
    <path d="M${x} ${y + h * .36} H${x + w} M${x} ${y + h * .7} H${x + w}" stroke="#6e4a2c" stroke-width="3"/>
    <path d="M${x + 4} ${y + 4} L${x + w - 4} ${y + h - 4} M${x + w - 4} ${y + 4} L${x + 4} ${y + h - 4}" stroke="rgba(80,48,24,.45)" stroke-width="3"/></g>`;
}

export function glassJar(x, y, s, fill, lid = '#b5522f') {
  return `<g><path d="M${n(x - 13 * s)} ${n(y - 22 * s)} h${n(26 * s)} v${n(8 * s)} q${n(6 * s)} ${n(6 * s)} ${n(6 * s)} ${n(14 * s)} v${n(24 * s)} q0 ${n(8 * s)} ${n(-8 * s)} ${n(8 * s)} h${n(-24 * s)} q${n(-8 * s)} 0 ${n(-8 * s)} ${n(-8 * s)} v${n(-24 * s)} q0 ${n(-8 * s)} ${n(6 * s)} ${n(-14 * s)} Z"
      fill="rgba(214,236,240,.5)" stroke="rgba(70,90,100,.55)" stroke-width="${n(2 * s)}"/>
    <path d="M${n(x - 15 * s)} ${n(y + 2 * s)} h${n(30 * s)} v${n(22 * s)} q0 ${n(6 * s)} ${n(-6 * s)} ${n(6 * s)} h${n(-18 * s)} q${n(-6 * s)} 0 ${n(-6 * s)} ${n(-6 * s)} Z" fill="${fill}" opacity=".9"/>
    <rect x="${n(x - 14 * s)}" y="${n(y - 30 * s)}" width="${n(28 * s)}" height="${n(9 * s)}" rx="${n(3 * s)}" fill="${lid}"/>
    <path d="M${n(x - 9 * s)} ${n(y - 12 * s)} v${n(30 * s)}" stroke="rgba(255,255,255,.75)" stroke-width="${n(4 * s)}" stroke-linecap="round"/></g>`;
}

export function bottle(x, y, s, glass, label = '#f3e3c2') {
  return `<g><path d="M${n(x - 5 * s)} ${n(y - 44 * s)} h${n(10 * s)} v${n(14 * s)} q${n(11 * s)} ${n(7 * s)} ${n(11 * s)} ${n(18 * s)} v${n(34 * s)} q0 ${n(7 * s)} ${n(-7 * s)} ${n(7 * s)} h${n(-18 * s)} q${n(-7 * s)} 0 ${n(-7 * s)} ${n(-7 * s)} v${n(-34 * s)} q0 ${n(-11 * s)} ${n(11 * s)} ${n(-18 * s)} Z"
      fill="${glass}" stroke="rgba(30,40,36,.5)" stroke-width="${n(2 * s)}"/>
    <rect x="${n(x - 12 * s)}" y="${n(y - 2 * s)}" width="${n(24 * s)}" height="${n(20 * s)}" rx="${n(3 * s)}" fill="${label}"/>
    <rect x="${n(x - 6 * s)}" y="${n(y - 50 * s)}" width="${n(12 * s)}" height="${n(8 * s)}" rx="${n(2 * s)}" fill="#8a5a34"/>
    <path d="M${n(x - 9 * s)} ${n(y - 8 * s)} v${n(26 * s)}" stroke="rgba(255,255,255,.55)" stroke-width="${n(3.4 * s)}" stroke-linecap="round"/></g>`;
}

export function breadLoaf(x, y, s, crust = '#d9963f', score = '#f6d9a0') {
  let cuts = '';
  for (const f of [-0.45, 0, 0.45]) {
    cuts += `<path d="M${n(x + f * 44 * s - 7 * s)} ${n(y - 9 * s)} q${n(7 * s)} ${n(-7 * s)} ${n(14 * s)} 0" fill="none" stroke="${score}" stroke-width="${n(4 * s)}" stroke-linecap="round"/>`;
  }
  return `<g><ellipse cx="${x}" cy="${y}" rx="${n(34 * s)}" ry="${n(17 * s)}" fill="${crust}" stroke="#9c6224" stroke-width="${n(2.2 * s)}"/>
    <ellipse cx="${n(x - 8 * s)}" cy="${n(y - 6 * s)}" rx="${n(20 * s)}" ry="${n(8 * s)}" fill="#eeb15e" opacity=".8"/>${cuts}</g>`;
}

export function cupcake(x, y, s, frosting, wrapper = '#c65b7c') {
  return `<g><path d="M${n(x - 17 * s)} ${y} h${n(34 * s)} l${n(-5 * s)} ${n(26 * s)} h${n(-24 * s)} Z" fill="${wrapper}" stroke="rgba(80,30,40,.4)" stroke-width="${n(2 * s)}"/>
    <path d="M${n(x - 9 * s)} ${n(y + 3 * s)} l${n(3 * s)} ${n(20 * s)} M${x} ${n(y + 3 * s)} v${n(20 * s)} M${n(x + 9 * s)} ${n(y + 3 * s)} l${n(-3 * s)} ${n(20 * s)}" stroke="rgba(255,255,255,.4)" stroke-width="${n(2.6 * s)}"/>
    <path d="M${n(x - 19 * s)} ${y} q${n(-4 * s)} ${n(-15 * s)} ${n(9 * s)} ${n(-16 * s)} q${n(-2 * s)} ${n(-13 * s)} ${n(10 * s)} ${n(-14 * s)} q${n(12 * s)} ${n(1 * s)} ${n(10 * s)} ${n(14 * s)} q${n(13 * s)} ${n(1 * s)} ${n(9 * s)} ${n(16 * s)} q${n(-19 * s)} ${n(7 * s)} ${n(-38 * s)} 0 Z" fill="${frosting}" stroke="rgba(90,40,50,.35)" stroke-width="${n(2 * s)}"/>
    <circle cx="${x}" cy="${n(y - 32 * s)}" r="${n(6 * s)}" fill="#c62f45"/><circle cx="${n(x - 2 * s)}" cy="${n(y - 34 * s)}" r="${n(2 * s)}" fill="#ffd9de"/></g>`;
}

/** Row of leaning books with varied heights, spines and bands. */
export function bookRow(x, y, count, seed, palette, leanIndex = -1) {
  let out = '', cx = x;
  let s = seed * 7919 + 13;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const w = 13 + rnd() * 9, h = 46 + rnd() * 26, c = palette[i % palette.length];
    const lean = i === leanIndex ? ` transform="rotate(11 ${n(cx + w / 2)} ${y})"` : '';
    out += `<g${lean}><rect x="${n(cx)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="2.5" fill="${c}" stroke="rgba(40,24,18,.45)" stroke-width="1.6"/>
      <rect x="${n(cx + 2.5)}" y="${n(y - h + 7)}" width="${n(w - 5)}" height="3.4" fill="#f3dfae" opacity=".85"/>
      <rect x="${n(cx + 2.5)}" y="${n(y - 13)}" width="${n(w - 5)}" height="3.4" fill="#f3dfae" opacity=".7"/>
      <rect x="${n(cx + w / 2 - 1.4)}" y="${n(y - h + 16)}" width="2.8" height="${n(h - 34)}" fill="rgba(255,240,200,.35)"/></g>`;
    cx += w + 2.4;
  }
  return out;
}

export function pottedPlant(x, y, s, leaf = '#3f8f5a', pot = '#b85c38', flowers = null) {
  let leaves = '';
  const angles = [-52, -32, -14, 4, 22, 40, 58];
  angles.forEach((a, i) => {
    const len = (46 + (i % 3) * 12) * s, rad = (a - 90) * Math.PI / 180;
    const tx = x + Math.cos(rad) * len, ty = y - 18 * s + Math.sin(rad) * len;
    const mx = x + Math.cos(rad + .5) * len * .55, my = y - 18 * s + Math.sin(rad + .5) * len * .55;
    leaves += `<path d="M${x} ${n(y - 16 * s)} Q${n(mx)} ${n(my)} ${n(tx)} ${n(ty)} Q${n(x + Math.cos(rad - .45) * len * .5)} ${n(y - 18 * s + Math.sin(rad - .45) * len * .5)} ${x} ${n(y - 16 * s)} Z"
      fill="${i % 2 ? leaf : shadeLeaf(leaf)}" stroke="rgba(18,60,34,.4)" stroke-width="${n(1.6 * s)}"/>`;
    if (flowers && i % 2 === 0) leaves += `<circle cx="${n(tx)}" cy="${n(ty)}" r="${n(6 * s)}" fill="${flowers}"/><circle cx="${n(tx)}" cy="${n(ty)}" r="${n(2.4 * s)}" fill="#ffe9a8"/>`;
  });
  return `<g>${leaves}
    <path d="M${n(x - 24 * s)} ${n(y - 18 * s)} h${n(48 * s)} l${n(-6 * s)} ${n(38 * s)} h${n(-36 * s)} Z" fill="${pot}" stroke="rgba(80,36,18,.5)" stroke-width="${n(2 * s)}"/>
    <rect x="${n(x - 27 * s)}" y="${n(y - 26 * s)}" width="${n(54 * s)}" height="${n(11 * s)}" rx="${n(3 * s)}" fill="${shadeLeaf(pot)}"/>
    <path d="M${n(x - 16 * s)} ${n(y - 8 * s)} v${n(22 * s)}" stroke="rgba(255,220,190,.45)" stroke-width="${n(4 * s)}" stroke-linecap="round"/></g>`;
}

function shadeLeaf(hex) {
  const v = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (v >> 16) - 34), g = Math.max(0, ((v >> 8) & 255) - 30), b = Math.max(0, (v & 255) - 26);
  return `rgb(${r},${g},${b})`;
}

export function butterfly(x, y, s, wing, spot = '#fff2cf') {
  return `<g transform="rotate(-14 ${x} ${y})">
    <ellipse cx="${n(x - 13 * s)}" cy="${n(y - 8 * s)}" rx="${n(14 * s)}" ry="${n(9 * s)}" fill="${wing}" transform="rotate(-32 ${n(x - 13 * s)} ${n(y - 8 * s)})"/>
    <ellipse cx="${n(x + 13 * s)}" cy="${n(y - 8 * s)}" rx="${n(14 * s)}" ry="${n(9 * s)}" fill="${wing}" transform="rotate(32 ${n(x + 13 * s)} ${n(y - 8 * s)})"/>
    <ellipse cx="${n(x - 10 * s)}" cy="${n(y + 8 * s)}" rx="${n(10 * s)}" ry="${n(7 * s)}" fill="${wing}" opacity=".8"/>
    <ellipse cx="${n(x + 10 * s)}" cy="${n(y + 8 * s)}" rx="${n(10 * s)}" ry="${n(7 * s)}" fill="${wing}" opacity=".8"/>
    <circle cx="${n(x - 14 * s)}" cy="${n(y - 9 * s)}" r="${n(3.4 * s)}" fill="${spot}"/><circle cx="${n(x + 14 * s)}" cy="${n(y - 9 * s)}" r="${n(3.4 * s)}" fill="${spot}"/>
    <ellipse cx="${x}" cy="${y}" rx="${n(3.4 * s)}" ry="${n(13 * s)}" fill="#3a2a3a"/>
    <path d="M${x} ${n(y - 12 * s)} q${n(-8 * s)} ${n(-9 * s)} ${n(-13 * s)} ${n(-10 * s)} M${x} ${n(y - 12 * s)} q${n(8 * s)} ${n(-9 * s)} ${n(13 * s)} ${n(-10 * s)}" fill="none" stroke="#3a2a3a" stroke-width="${n(2 * s)}" stroke-linecap="round"/></g>`;
}

/** Sitting cat silhouette with ear, eye and curled tail — a scene mascot. */
export function sittingCat(x, y, s, fur = '#2e2a3e', eye = '#ffd76a', tailUp = true) {
  const tail = tailUp
    ? `<path d="M${n(x + 20 * s)} ${n(y - 6 * s)} q${n(26 * s)} ${n(-4 * s)} ${n(20 * s)} ${n(-34 * s)}" fill="none" stroke="${fur}" stroke-width="${n(9 * s)}" stroke-linecap="round"/>`
    : `<path d="M${n(x + 20 * s)} ${n(y - 4 * s)} q${n(30 * s)} ${n(6 * s)} ${n(38 * s)} ${n(-8 * s)}" fill="none" stroke="${fur}" stroke-width="${n(9 * s)}" stroke-linecap="round"/>`;
  return `<g>${tail}
    <path d="M${n(x - 22 * s)} ${y} q${n(-4 * s)} ${n(-38 * s)} ${n(12 * s)} ${n(-48 * s)} h${n(22 * s)} q${n(16 * s)} ${n(10 * s)} ${n(12 * s)} ${n(48 * s)} Z" fill="${fur}"/>
    <circle cx="${n(x + 1 * s)}" cy="${n(y - 58 * s)}" r="${n(17 * s)}" fill="${fur}"/>
    <path d="M${n(x - 14 * s)} ${n(y - 68 * s)} l${n(-3 * s)} ${n(-15 * s)} l${n(14 * s)} ${n(8 * s)} Z M${n(x + 16 * s)} ${n(y - 68 * s)} l${n(3 * s)} ${n(-15 * s)} l${n(-14 * s)} ${n(8 * s)} Z" fill="${fur}"/>
    <circle cx="${n(x - 6 * s)}" cy="${n(y - 59 * s)}" r="${n(2.6 * s)}" fill="${eye}"/><circle cx="${n(x + 8 * s)}" cy="${n(y - 59 * s)}" r="${n(2.6 * s)}" fill="${eye}"/>
    <path d="M${n(x - 16 * s)} ${y} h${n(36 * s)}" stroke="${fur}" stroke-width="${n(7 * s)}" stroke-linecap="round"/></g>`;
}

export function gull(x, y, s, body = '#f4f6f8', wingUp = true) {
  const wing = wingUp
    ? `<path d="M${x} ${y} q${n(-24 * s)} ${n(-20 * s)} ${n(-42 * s)} ${n(-12 * s)} q${n(20 * s)} ${n(2 * s)} ${n(30 * s)} ${n(12 * s)} Z" fill="#cfdbe4"/>`
    : `<path d="M${x} ${y} q${n(-26 * s)} ${n(4 * s)} ${n(-40 * s)} ${n(18 * s)} q${n(22 * s)} ${n(-6 * s)} ${n(32 * s)} ${n(-10 * s)} Z" fill="#cfdbe4"/>`;
  return `<g>${wing}<ellipse cx="${x}" cy="${y}" rx="${n(24 * s)}" ry="${n(11 * s)}" fill="${body}" stroke="rgba(90,110,130,.4)" stroke-width="${n(1.6 * s)}"/>
    <circle cx="${n(x + 22 * s)}" cy="${n(y - 8 * s)}" r="${n(9 * s)}" fill="${body}"/>
    <path d="M${n(x + 30 * s)} ${n(y - 8 * s)} l${n(13 * s)} ${n(3 * s)} l${n(-13 * s)} ${n(4 * s)} Z" fill="#e8912d"/>
    <circle cx="${n(x + 24 * s)}" cy="${n(y - 10 * s)}" r="${n(2 * s)}" fill="#26303c"/>
    <path d="M${n(x - 22 * s)} ${y} l${n(-16 * s)} ${n(-6 * s)} v${n(12 * s)} Z" fill="#dbe5ec"/></g>`;
}

export function barrel(x, y, s, tone = '#8a5f3a', band = '#4c3a30') {
  return `<g><path d="M${n(x - 24 * s)} ${n(y - 52 * s)} q${n(-7 * s)} ${n(26 * s)} 0 ${n(52 * s)} h${n(48 * s)} q${n(7 * s)} ${n(-26 * s)} 0 ${n(-52 * s)} Z" fill="${tone}" stroke="#5a3d22" stroke-width="${n(2.2 * s)}"/>
    <ellipse cx="${x}" cy="${n(y - 52 * s)}" rx="${n(24 * s)}" ry="${n(7 * s)}" fill="#a97a4c"/>
    <path d="M${n(x - 28 * s)} ${n(y - 38 * s)} h${n(56 * s)} M${n(x - 29 * s)} ${n(y - 14 * s)} h${n(58 * s)}" stroke="${band}" stroke-width="${n(5 * s)}"/>
    <path d="M${n(x - 12 * s)} ${n(y - 50 * s)} v${n(48 * s)} M${x} ${n(y - 52 * s)} v${n(52 * s)} M${n(x + 12 * s)} ${n(y - 50 * s)} v${n(48 * s)}" stroke="rgba(70,44,20,.5)" stroke-width="${n(2.4 * s)}"/></g>`;
}

export function hangingSign(x, y, w, text, board = '#4a2f3f', ink = '#ffd98a') {
  return `<g><line x1="${x + 12}" y1="${y - 26}" x2="${x + 12}" y2="${y}" stroke="#2c1e2c" stroke-width="3"/>
    <line x1="${x + w - 12}" y1="${y - 26}" x2="${x + w - 12}" y2="${y}" stroke="#2c1e2c" stroke-width="3"/>
    <rect x="${x}" y="${y}" width="${w}" height="42" rx="9" fill="${board}" stroke="#2c1e2c" stroke-width="2.6"/>
    <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="32" rx="6" fill="none" stroke="${ink}" stroke-width="1.6" opacity=".65"/>
    <text x="${x + w / 2}" y="${y + 29}" text-anchor="middle" font-size="19" font-weight="700" letter-spacing="2.5" fill="${ink}" font-family="Georgia, 'Times New Roman', serif">${text}</text></g>`;
}

export function roundClock(x, y, r, hourAngle, minuteAngle, face = '#f7ecd2') {
  const hand = (angle, len, wdt, colour) => {
    const rad = (angle - 90) * Math.PI / 180;
    return `<line x1="${x}" y1="${y}" x2="${n(x + Math.cos(rad) * len)}" y2="${n(y + Math.sin(rad) * len)}" stroke="${colour}" stroke-width="${wdt}" stroke-linecap="round"/>`;
  };
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    const rad = i * Math.PI / 6;
    ticks += `<circle cx="${n(x + Math.cos(rad) * r * .8)}" cy="${n(y + Math.sin(rad) * r * .8)}" r="${i % 3 ? 2 : 3.4}" fill="#5a4632"/>`;
  }
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${face}" stroke="#4a3428" stroke-width="6"/>
    <circle cx="${x}" cy="${y}" r="${r * .92}" fill="none" stroke="#c9a86a" stroke-width="2"/>${ticks}
    ${hand(hourAngle, r * .52, 6, '#3c2c20')}${hand(minuteAngle, r * .74, 4, '#3c2c20')}
    <circle cx="${x}" cy="${y}" r="5" fill="#b5522f"/></g>`;
}

export function suitcase(x, y, w, h, colour, strap = '#5a3d2a') {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${colour}" stroke="rgba(50,30,20,.5)" stroke-width="2.6"/>
    <rect x="${x + w * .18}" y="${y}" width="9" height="${h}" fill="${strap}"/><rect x="${x + w * .72}" y="${y}" width="9" height="${h}" fill="${strap}"/>
    <path d="M${x + w * .38} ${y} q${w * .12} ${-16} ${w * .24} 0" fill="none" stroke="${strap}" stroke-width="6"/>
    <rect x="${x + w * .42}" y="${y + h * .38}" width="${w * .16}" height="${h * .22}" rx="3" fill="#e8c87a" stroke="#9c7a34" stroke-width="2"/>
    <circle cx="${x + w * .3}" cy="${y + h * .3}" r="7" fill="#f3e3c2" opacity=".85"/><circle cx="${x + w * .62}" cy="${y + h * .68}" r="6" fill="#f3e3c2" opacity=".7"/></g>`;
}

export function vignette(prefix, w = SCENE_W, h = SCENE_H) {
  return `<rect width="${w}" height="${h}" fill="url(#${prefix}-vig)" pointer-events="none"/>`;
}

export function vignetteDef(prefix) {
  return `<radialGradient id="${prefix}-vig" cx=".5" cy=".46" r=".78">
    <stop offset=".62" stop-color="#000" stop-opacity="0"/>
    <stop offset="1" stop-color="#12081c" stop-opacity=".38"/></radialGradient>`;
}

/** Wrap scene body into a full SVG document string. */
export function sceneSvg(prefix, defs, body, label) {
  return `<svg viewBox="0 0 ${SCENE_W} ${SCENE_H}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">
    <defs>${defs}${vignetteDef(prefix)}</defs>${body}${vignette(prefix)}</svg>`;
}
