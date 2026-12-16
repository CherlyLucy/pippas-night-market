// scenes-interior.js — Scene 2: the bakery, Scene 4: the bookshop.
// Both interiors are drawn by one function each; the right panel passes a Set of
// active difference ids and only those small details change.

import {
  skyGradient, radialGlow, glowHalo, paperLantern, stringLights, glassJar, bottle,
  breadLoaf, cupcake, bookRow, pottedPlant, sittingCat, hangingSign, roundClock,
  crescentMoon, starField, sceneSvg, seededScatter,
} from './art-primitives.js';

/* ------------------------------- Bakery ---------------------------------- */

function bakeryWallpaper() {
  const dots = seededScatter(23, 90, (a, b) =>
    `<circle cx="${Math.round(a * 640)}" cy="${Math.round(b * 400)}" r="3" fill="rgba(255,230,190,.16)"/>`);
  let bricks = '';
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 10; col++) {
      bricks += `<rect x="${col * 66 + (row % 2) * 30 - 14}" y="${452 + row * 22}" width="58" height="16" rx="3" fill="${row % 2 ? '#8a5a44' : '#96644a'}" stroke="rgba(60,34,22,.4)"/>`;
    }
  }
  return `<rect width="640" height="560" fill="#7a4636"/>${dots}
    <rect x="0" y="430" width="640" height="130" fill="#6e4030"/>${bricks}
    <path d="M0 430 H640" stroke="#4c2a1e" stroke-width="6"/>`;
}

function bakeryShelves(mutated) {
  const shelf = (y) => `<rect x="36" y="${y}" width="356" height="13" rx="4" fill="#5f3a28" stroke="#3e2416" stroke-width="2.4"/>
    <path d="M64 ${y + 13} l14 20 M356 ${y + 13} l-14 20" stroke="#3e2416" stroke-width="6"/>`;
  return `<g>
    ${shelf(196)}${shelf(292)}
    ${breadLoaf(84, 178, 0.95)}${breadLoaf(152, 180, 0.8, '#c97e33')}${breadLoaf(214, 178, 0.9)}
    ${glassJar(282, 164, 0.9, mutated.has('bakery-jar') ? '#3fbfae' : '#e8912d')}
    ${glassJar(330, 168, 0.78, '#c93b4e')}
    ${cupcake(70, 256, 0.95, mutated.has('bakery-cupcake') ? '#7a4fd0' : '#ff9db4')}
    ${cupcake(122, 258, 0.85, '#f6e3c2')}${cupcake(172, 256, 0.95, '#8a5a34')}
    ${breadLoaf(248, 274, 0.85, '#e0a44a')}
    ${mutated.has('bakery-loaf') ? '' : breadLoaf(322, 276, 0.72, '#c97e33')}
    ${bottle(368, 252, 0.8, '#2f7f6e')}
  </g>`;
}

function bakeryCakeStand(mutated) {
  const tier = (y, w, colour) => `<rect x="${150 - w / 2}" y="${y}" width="${w}" height="34" rx="8" fill="${colour}" stroke="rgba(110,60,40,.4)" stroke-width="2.2"/>
    <path d="M${150 - w / 2} ${y + 8} q${w / 6} 14 ${w / 3} 0 q${w / 6} 14 ${w / 3} 0 q${w / 6} 14 ${w / 3} 0" fill="#fff4e0" opacity=".9"/>`;
  const cherries = mutated.has('bakery-cherries') ? 3 : 5;
  let cherryRow = '';
  for (let i = 0; i < cherries; i++) {
    cherryRow += `<circle cx="${118 + i * 16}" cy="352" r="7" fill="#c62f45"/><circle cx="${115 + i * 16}" cy="349" r="2.2" fill="#ffd9de"/>`;
  }
  return `<g>
    <ellipse cx="150" cy="452" rx="86" ry="13" fill="#d9c8ae" stroke="#a68f6a" stroke-width="2.4"/>
    <path d="M138 452 h24 l6 -26 h-36 Z" fill="#c9b48f"/>
    ${tier(392, 132, '#f2b8c6')}${tier(360, 104, '#fff0d8')}
    ${cherryRow}
    <circle cx="150" cy="338" r="10" fill="#c62f45"/><path d="M150 330 q6 -12 16 -13" fill="none" stroke="#4d7a3a" stroke-width="3.4"/>
  </g>`;
}

function bakeryOven(mutated) {
  const flame = mutated.has('bakery-oven')
    ? `<path d="M492 430 q10 -26 22 -34 q2 18 12 26 q10 -8 8 -22 q16 16 12 34 q-4 16 -27 16 q-24 0 -27 -20" fill="#ff8a3c"/>
       <path d="M506 436 q6 -16 14 -20 q8 10 4 20 q-9 8 -18 0" fill="#ffd76a"/>`
    : `<path d="M488 434 q8 -34 26 -48 q4 22 16 32 q12 -12 8 -30 q20 20 14 48 q-6 18 -32 18 q-28 0 -32 -20" fill="#ff7a2d"/>
       <path d="M504 440 q8 -22 18 -28 q10 14 4 28 q-12 10 -22 0" fill="#ffd76a"/>`;
  return `<g>
    <path d="M442 470 V330 q0 -34 34 -34 h88 q34 0 34 34 v140 Z" fill="#5a3a34" stroke="#38221e" stroke-width="3"/>
    <path d="M442 356 h156 M442 430 h156" stroke="#38221e" stroke-width="4"/>
    <rect x="466" y="368" width="108" height="86" rx="40" fill="#2c1610" stroke="#8a5a44" stroke-width="6"/>
    ${flame}
    <path d="M478 452 h84" stroke="#1c0e08" stroke-width="7" stroke-linecap="round"/>
    <circle cx="478" cy="330" r="11" fill="#c9b48f" stroke="#7a6248" stroke-width="3"/>
    <circle cx="520" cy="330" r="11" fill="#c9b48f" stroke="#7a6248" stroke-width="3"/>
    <circle cx="562" cy="330" r="11" fill="#c9b48f" stroke="#7a6248" stroke-width="3"/>
    <path d="M478 330 l6 -6 M520 330 l-7 -4 M562 330 l5 6" stroke="#5a4632" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="442" y="470" width="156" height="16" fill="#38221e"/>
    <path d="M470 300 q-8 -20 4 -34 M520 296 q-8 -20 4 -34 M566 300 q-8 -20 4 -34" fill="none" stroke="rgba(255,240,220,.55)" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

export function renderBakery(prefix, mutated) {
  const defs = skyGradient(prefix, 'wall', '#8a5240', '#6e4030') + radialGlow(prefix, 'glow', '#ffca6a');
  const lampShade = mutated.has('bakery-lamp') ? '#2f8f6e' : '#c93b4e';
  const body = `
    ${bakeryWallpaper()}
    <rect x="0" y="0" width="640" height="86" fill="#5f3428"/>
    ${stringLights(20, 44, 620, 44, 40, 13, ['#ffd76a', '#ff9d5c', '#ff6b81'])}
    ${hangingSign(232, 96, 176, mutated.has('bakery-sign') ? 'PATISSERIE' : 'BAKERY', '#4a2a22')}
    ${roundClock(556, 128, 42, mutated.has('bakery-clock') ? 300 : 215, mutated.has('bakery-clock') ? 60 : 330)}
    <g><rect x="36" y="104" width="120" height="74" rx="8" fill="#3a4a6e" stroke="#4c2a1e" stroke-width="6"/>
      ${starField(5, 16, 120, 70)}
      <path d="M36 104 h34 v74 h-34 q14 -37 0 -74" fill="${mutated.has('bakery-curtain') ? '#2f8f6e' : '#c65b7c'}"/>
      <path d="M156 104 h-34 v74 h34 q-14 -37 0 -74" fill="${mutated.has('bakery-curtain') ? '#2f8f6e' : '#c65b7c'}"/>
      ${crescentMoon(104, 132, 15, '#ffe9a8', '#3a4a6e')}</g>
    ${bakeryShelves(mutated)}
    <g><line x1="452" y1="86" x2="452" y2="150" stroke="#38221e" stroke-width="4"/>
      ${glowHalo(prefix, 452, 186, 70)}
      <path d="M414 192 L452 148 L490 192 Z" fill="${lampShade}" stroke="rgba(60,20,20,.45)" stroke-width="2.6"/>
      <circle cx="452" cy="196" r="11" fill="#ffe9a8"/></g>
    ${bakeryOven(mutated)}
    <rect x="24" y="452" width="392" height="22" rx="6" fill="#7d4e34" stroke="#4c2e1e" stroke-width="2.6"/>
    <rect x="36" y="474" width="368" height="62" fill="#5f3a28"/>
    <path d="M36 494 h368 M36 516 h368" stroke="#4c2e1e" stroke-width="3.4"/>
    ${bakeryCakeStand(mutated)}
    <g>${cupcake(282, 412, 0.9, '#a8d9c9')}${cupcake(330, 414, 0.8, '#ff9db4')}
      <ellipse cx="306" cy="450" rx="58" ry="9" fill="#d9c8ae"/></g>
    <g><path d="M356 452 l10 -52 h44 l10 52 Z" fill="${mutated.has('bakery-bag') ? '#7a4fd0' : '#d9b48a'}" stroke="#9c7a4e" stroke-width="2.4"/>
      <path d="M366 426 h44 M370 440 h36" stroke="rgba(120,84,44,.6)" stroke-width="3.4"/>
      ${breadLoaf(388, 396, 0.62)}</g>
    ${pottedPlant(596, 540, 0.85, '#3f8f5a', '#b85c38', mutated.has('bakery-plant') ? null : '#ff9db4')}
    ${sittingCat(66, 548, 0.8, '#4a3428', '#ffd76a', !mutated.has('bakery-cat'))}
    ${paperLantern(404, 150, 0.62, '#ffb03a')}`;
  return sceneSvg(prefix, defs, body, 'Cosy bakery with shelves of bread, cakes and a glowing oven');
}

/* ------------------------------- Bookshop --------------------------------- */

function bookshopShelves(mutated) {
  const palette = ['#a63d40', '#2f6e7a', '#c98a2d', '#5a4a8a', '#3f7a4a', '#b5522f', '#7a3b5e', '#2f5a8a'];
  const shelfUnit = (x, rows, seed) => {
    let out = `<rect x="${x}" y="92" width="196" height="356" rx="8" fill="#4c3222" stroke="#2e1c12" stroke-width="3.4"/>`;
    rows.forEach((row, r) => {
      const y = 176 + r * 88;
      out += bookRow(x + 14, y, row, seed + r * 3, palette, mutated.has('book-lean') && r === 1 && x < 100 ? 4 : -1);
      out += `<rect x="${x + 6}" y="${y}" width="184" height="11" rx="3" fill="#6e4a2c" stroke="#2e1c12" stroke-width="2"/>`;
    });
    return out;
  };
  return shelfUnit(28, [9, 8, 9, 8], 11) + shelfUnit(416, [8, 9, 8, 9], 29);
}

function bookshopGlobe(mutated) {
  const land = mutated.has('book-globe') ? '#e8b45a' : '#5aa86e';
  return `<g>
    <circle cx="320" cy="330" r="56" fill="#3a7ab8" stroke="#2a4a6e" stroke-width="3.4"/>
    <path d="M282 296 q26 -22 48 -6 q10 14 -8 24 q-26 12 -40 -2 q-8 -8 0 -16" fill="${land}"/>
    <path d="M322 344 q30 -8 40 14 q6 20 -16 28 q-24 6 -32 -14 q-4 -20 8 -28" fill="${land}"/>
    <path d="M272 352 q14 -6 20 8 q2 14 -12 16 q-14 -2 -14 -14 q0 -8 6 -10" fill="${land}"/>
    <path d="M264 330 h112 M320 274 v112 M282 288 q38 20 76 0 M282 372 q38 -20 76 0" fill="none" stroke="rgba(220,240,255,.45)" stroke-width="2.2"/>
    <path d="M268 300 a56 56 0 0 1 104 60" fill="none" stroke="#c9a86a" stroke-width="6"/>
    <path d="M320 388 v26 M282 426 h76" stroke="#6e4a2c" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="298" cy="304" rx="18" ry="10" fill="rgba(255,255,255,.35)" transform="rotate(-28 298 304)"/>
  </g>`;
}

function bookshopArmchair(mutated) {
  const cushion = mutated.has('book-cushion') ? '#2f8f6e' : '#c98a2d';
  return `<g>
    <path d="M96 470 v-92 q0 -30 34 -30 h64 q34 0 34 30 v92 Z" fill="#7a3b4e" stroke="#4e2434" stroke-width="3"/>
    <path d="M112 452 v-78 q0 -18 20 -18 h60 q20 0 20 18 v78 Z" fill="#8f4660"/>
    <rect x="78" y="420" width="44" height="72" rx="18" fill="#7a3b4e" stroke="#4e2434" stroke-width="3"/>
    <rect x="202" y="420" width="44" height="72" rx="18" fill="#7a3b4e" stroke="#4e2434" stroke-width="3"/>
    <rect x="118" y="440" width="88" height="34" rx="12" fill="#a65574"/>
    <rect x="138" y="398" width="48" height="48" rx="10" fill="${cushion}" transform="rotate(-7 162 422)"/>
    <path d="M96 492 h132 M104 492 v34 M220 492 v34" stroke="#4e2434" stroke-width="8" stroke-linecap="round"/>
    <circle cx="140" cy="386" r="4.6" fill="#5e2c40"/><circle cx="162" cy="382" r="4.6" fill="#5e2c40"/><circle cx="184" cy="386" r="4.6" fill="#5e2c40"/>
  </g>`;
}

export function renderBookshop(prefix, mutated) {
  const defs = skyGradient(prefix, 'wall', '#4a3a5e', '#382a48') + radialGlow(prefix, 'glow', '#ffca6a');
  const lampShade = mutated.has('book-lamp') ? '#2f6e7a' : '#e8912d';
  const stackCount = mutated.has('book-stack') ? 3 : 4;
  let stack = '';
  const stackColours = ['#a63d40', '#2f6e7a', '#c98a2d', '#5a4a8a'];
  for (let i = 0; i < stackCount; i++) {
    stack += `<rect x="${452 + (i % 2) * 7}" y="${502 - i * 24}" width="92" height="21" rx="4" fill="${stackColours[i]}" stroke="rgba(40,24,18,.5)" stroke-width="2"/>
      <rect x="${460 + (i % 2) * 7}" y="${507 - i * 24}" width="60" height="4" fill="#f3dfae" opacity=".8"/>`;
  }
  const body = `
    <rect width="640" height="560" fill="url(#${prefix}-wall)"/>
    ${seededScatter(31, 70, (a, b) => `<circle cx="${Math.round(a * 640)}" cy="${Math.round(b * 430)}" r="2.6" fill="rgba(255,230,190,.13)"/>`)}
    <rect x="0" y="448" width="640" height="112" fill="#4c3222"/>
    <path d="M0 478 h640 M0 508 h640 M0 538 h640" stroke="#38241a" stroke-width="4"/>
    <ellipse cx="320" cy="516" rx="216" ry="34" fill="#6e3b52"/>
    <ellipse cx="320" cy="516" rx="188" ry="26" fill="none" stroke="#c9a86a" stroke-width="3" stroke-dasharray="10 8"/>
    ${bookshopShelves(mutated)}
    <g><rect x="252" y="84" width="136" height="150" rx="64" fill="#232a52" stroke="#6e4a2c" stroke-width="8"/>
      <g transform="translate(258 92)">${starField(9, 22, 124, 132)}</g>
      ${crescentMoon(356, 126, mutated.has('book-moon') ? 13 : 19, '#ffe9a8', '#232a52')}
      <path d="M320 84 v150 M252 158 h136" stroke="#6e4a2c" stroke-width="6"/>
      <path d="M262 220 q30 -26 58 -6 q28 -20 58 6 v14 h-116 Z" fill="#1a2044"/></g>
    ${hangingSign(262, 252, 116, mutated.has('book-sign') ? 'RARE BOOKS' : 'BOOKS', '#33244a')}
    ${roundClock(320, 452, 0, 0, 0)}
    ${bookshopGlobe(mutated)}
    <g><path d="M238 448 L286 150 M262 448 L310 150" stroke="#8a5f3a" stroke-width="9" stroke-linecap="round"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => {
        if (mutated.has('book-ladder') && i === 3) return '';
        const y = 408 - i * 46, x = 244 + i * 7.4;
        return `<line x1="${x}" y1="${y}" x2="${x + 26}" y2="${y}" stroke="#a97a4c" stroke-width="7" stroke-linecap="round"/>`;
      }).join('')}</g>
    ${bookshopArmchair(mutated)}
    <g>${glowHalo(prefix, 288, 392, 66)}
      <path d="M288 512 v-96" stroke="#38241a" stroke-width="7"/>
      <path d="M252 416 L288 362 L324 416 Z" fill="${lampShade}" stroke="rgba(60,34,10,.5)" stroke-width="2.6"/>
      <circle cx="288" cy="420" r="10" fill="#ffe9a8"/>
      <path d="M262 512 h52" stroke="#38241a" stroke-width="8" stroke-linecap="round"/></g>
    ${stack}
    <g><ellipse cx="574" cy="452" rx="34" ry="8" fill="#d9c8ae"/>
      <path d="M552 424 h44 l-6 26 h-32 Z" fill="${mutated.has('book-teacup') ? '#2f6e7a' : '#c65b7c'}" stroke="rgba(70,34,40,.45)" stroke-width="2.2"/>
      <path d="M596 430 q18 2 12 14 q-4 8 -16 6" fill="none" stroke="${mutated.has('book-teacup') ? '#2f6e7a' : '#c65b7c'}" stroke-width="5"/>
      <path d="M566 414 q-6 -12 3 -22 M582 414 q-6 -12 3 -22" fill="none" stroke="rgba(255,244,220,.7)" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="540" y="452" width="68" height="52" fill="#5f3a28"/><path d="M540 468 h68" stroke="#422818" stroke-width="3.4"/></g>
    ${pottedPlant(596, 150, 0.72, '#3f8f5a', '#7a4a6e', mutated.has('book-plant') ? '#ff9db4' : null)}
    ${sittingCat(392, 544, 0.82, '#33283e', '#ffd76a', !mutated.has('book-cat'))}
    ${paperLantern(120, 66, 0.66, mutated.has('book-lantern') ? '#3fbfae' : '#ff8a3c')}${paperLantern(520, 66, 0.66, '#c39bff')}`;
  return sceneSvg(prefix, defs, body, 'Quiet bookshop with tall shelves, a globe and an armchair');
}
