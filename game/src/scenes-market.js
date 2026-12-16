// scenes-market.js — Scene 1: Pippa's lantern-lit night market street.
// renderNightMarket(prefix, mutated) draws the whole picture; `mutated` is a Set of
// difference ids active on the right-hand panel, so both panels share one drawing
// and can never drift apart except where a difference deliberately changes them.

import {
  skyGradient, radialGlow, glowHalo, starField, crescentMoon, paperLantern,
  stringLights, stripedAwning, woodenCrate, glassJar, bottle, breadLoaf,
  sittingCat, hangingSign, barrel, sceneSvg, seededScatter,
} from './art-primitives.js';

const BULBS = ['#ffd76a', '#ff9d5c', '#ff6b81', '#7fe0c3', '#ffd76a', '#c39bff'];

function rooftopHouses(mutated) {
  // Layered rooftops and lit windows behind the stalls.
  let windows = '';
  const litAt = (col, row) => (col * 7 + row * 3) % 4 !== 0;
  for (let col = 0; col < 9; col++) {
    for (let row = 0; row < 3; row++) {
      const x = 26 + col * 68, y = 128 + row * 52;
      const darkWindow = mutated.has('market-window') && col === 6 && row === 1;
      const lit = litAt(col, row) && !darkWindow;
      windows += `<rect x="${x}" y="${y}" width="30" height="38" rx="4"
          fill="${lit ? '#ffca6a' : '#2c2a4a'}" stroke="#191430" stroke-width="3"/>
        <path d="M${x + 15} ${y} v38 M${x} ${y + 19} h30" stroke="#191430" stroke-width="2.4"/>
        ${lit ? `<rect x="${x + 3}" y="${y + 3}" width="10" height="14" fill="#ffe9b0" opacity=".8"/>` : ''}`;
    }
  }
  let tiles = '';
  for (let i = 0; i < 16; i++) {
    tiles += `<path d="M${i * 42} 118 q21 -16 42 0" fill="none" stroke="#241a3e" stroke-width="5"/>`;
  }
  return `<g>
    <path d="M0 300 V150 L90 108 L190 146 L300 100 L420 142 L520 104 L640 148 V300 Z" fill="#33254e"/>
    <path d="M0 168 L90 122 L190 158 L300 114 L420 154 L520 118 L640 160 V186 L520 144 L420 180 L300 140 L190 184 L90 148 L0 192 Z" fill="#453064"/>
    ${tiles}${windows}
    <rect x="118" y="66" width="16" height="52" fill="#3a2a56"/><rect x="112" y="58" width="28" height="12" rx="3" fill="#241a3e"/>
    <path d="M126 52 q-12 -18 2 -30 q16 -12 8 -30" fill="none" stroke="rgba(220,215,240,.5)" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function fruitPile(x, y, colours, count, skipTop = false) {
  const spots = [[0, 0], [26, 0], [52, 0], [13, -20], [39, -20], [26, -40]];
  let out = '';
  spots.slice(0, count).forEach(([dx, dy], i) => {
    if (skipTop && i === 5) return;
    const c = colours[i % colours.length];
    out += `<circle cx="${x + dx}" cy="${y + dy}" r="15" fill="${c}" stroke="rgba(70,30,10,.4)" stroke-width="2"/>
      <circle cx="${x + dx - 5}" cy="${y + dy - 6}" r="4.4" fill="rgba(255,255,255,.55)"/>
      <path d="M${x + dx} ${y + dy - 14} q4 -8 12 -8 q-2 8 -12 8" fill="#4d9a52"/>`;
  });
  return out;
}

function hangingPeppers(x, y, count) {
  let out = `<line x1="${x}" y1="${y - 34}" x2="${x}" y2="${y + count * 21}" stroke="#5a4632" stroke-width="2.6"/>`;
  for (let i = 0; i < count; i++) {
    const sway = i % 2 ? 7 : -7;
    out += `<path d="M${x} ${y + i * 21} q${sway} 4 ${sway} 14 q0 9 -7 12 q-6 -4 -5 -13 q1 -9 12 -13" fill="${i % 2 ? '#c62f2f' : '#e0522d'}" stroke="rgba(90,20,10,.45)" stroke-width="1.6"/>`;
  }
  return out;
}

function buntingFlags(mutated) {
  const palette = ['#ff6b81', '#ffd76a', '#3fbfae', '#ff9d5c', '#c39bff'];
  let flags = '';
  for (let i = 0; i < 9; i++) {
    const t = i / 8, x = 196 + t * 248, y = 196 + Math.sin(t * Math.PI) * 34;
    const colour = mutated.has('market-flag') && i === 4 ? '#3fbfae' : palette[i % palette.length];
    flags += `<path d="M${x} ${y} h30 l-15 34 Z" fill="${colour}" stroke="rgba(40,16,30,.4)" stroke-width="1.8"/>`;
  }
  return `<path d="M190 196 Q320 244 450 196" fill="none" stroke="#241a30" stroke-width="2.6"/>${flags}`;
}

function leftStall(mutated) {
  const lanternColour = mutated.has('market-lantern') ? '#2fbfae' : '#e84a4a';
  return `<g>
    <rect x="34" y="300" width="14" height="168" fill="#5b3a2e"/>
    <rect x="258" y="300" width="14" height="168" fill="#5b3a2e"/>
    <rect x="44" y="292" width="220" height="150" fill="#6e4433"/>
    <rect x="44" y="292" width="220" height="150" fill="rgba(255,170,80,.14)"/>
    ${stripedAwning(22, 238, 262, 52, '#c93b4e', '#f6e3c2')}
    ${glowHalo('P', 96, 352, 86)}
    ${paperLantern(96, 352, 1.25, lanternColour)}
    ${paperLantern(214, 340, 0.92, '#ffb03a')}
    ${hangingSign(128, 268, 118, mutated.has('market-sign') ? 'DUMPLINGS' : 'NOODLES')}
    <rect x="34" y="408" width="242" height="20" rx="5" fill="#7d4e34" stroke="#4c2e1e" stroke-width="2.6"/>
    <rect x="44" y="428" width="222" height="44" fill="#5f3a28"/>
    <path d="M44 442 h222 M44 458 h222" stroke="#4c2e1e" stroke-width="3"/>
    <rect x="52" y="330" width="204" height="9" rx="3" fill="#4c2e1e"/>
    ${glassJar(62, 306, 0.62, '#3fbfae')}${bottle(240, 298, 0.62, '#c93b4e')}
    <path d="M58 344 q40 16 84 4 q44 -12 84 2" fill="none" stroke="#2c1c2c" stroke-width="2.4"/>
    ${paperLantern(84, 362, 0.42, '#ff6b81')}${paperLantern(128, 368, 0.42, '#ffd76a')}${paperLantern(172, 362, 0.42, '#7fe0c3')}
    ${glassJar(70, 372, 0.95, mutated.has('market-jar') ? '#7a4fd0' : '#e8912d')}
    ${glassJar(112, 376, 0.8, '#c93b4e')}
    ${breadLoaf(176, 392, 0.85)}
    ${breadLoaf(226, 396, 0.7, '#c97e33')}
    <ellipse cx="150" cy="404" rx="30" ry="9" fill="#3a5a7a"/>
    <path d="M124 402 q26 -20 52 0 q-4 14 -26 14 q-22 0 -26 -14" fill="#f3e3c2" stroke="#b09a72" stroke-width="2"/>
    <path d="M138 388 q-6 -14 4 -24 M156 388 q-6 -14 4 -24" fill="none" stroke="rgba(255,244,220,.75)" stroke-width="4" stroke-linecap="round"/>
    ${hangingPeppers(252, 330, mutated.has('market-peppers') ? 3 : 4)}
    <rect x="58" y="470" width="54" height="12" rx="5" fill="#7d4e34"/><rect x="66" y="482" width="9" height="34" fill="#5b3a2e"/><rect x="96" y="482" width="9" height="34" fill="#5b3a2e"/>
    <rect x="196" y="470" width="54" height="12" rx="5" fill="#7d4e34"/><rect x="204" y="482" width="9" height="34" fill="#5b3a2e"/><rect x="234" y="482" width="9" height="34" fill="#5b3a2e"/>
  </g>`;
}

function rightStall(mutated) {
  const awningA = mutated.has('market-awning') ? '#2f7f9f' : '#2f8f6e';
  return `<g>
    <rect x="372" y="300" width="14" height="168" fill="#5b3a2e"/>
    <rect x="596" y="300" width="14" height="168" fill="#5b3a2e"/>
    <rect x="382" y="292" width="220" height="150" fill="#64402e"/>
    <rect x="382" y="292" width="220" height="150" fill="rgba(120,220,190,.1)"/>
    ${stripedAwning(360, 238, 262, 52, awningA, '#f6e3c2', true)}
    ${glowHalo('P', 548, 348, 82)}
    ${paperLantern(548, 348, 1.18, '#ff8a3c')}
    ${paperLantern(434, 338, 0.88, '#ff6b81')}
    ${hangingSign(452, 268, 104, 'FRUIT')}
    <rect x="366" y="408" width="244" height="20" rx="5" fill="#7d4e34" stroke="#4c2e1e" stroke-width="2.6"/>
    <rect x="376" y="428" width="224" height="44" fill="#553322"/>
    <path d="M376 442 h224 M376 458 h224" stroke="#422818" stroke-width="3"/>
    <rect x="390" y="330" width="204" height="9" rx="3" fill="#422818"/>
    ${bottle(404, 298, 0.62, '#e8912d')}${glassJar(582, 306, 0.62, '#c65b7c')}
    <path d="M396 344 q40 16 84 4 q44 -12 84 2" fill="none" stroke="#2c1c2c" stroke-width="2.4"/>
    ${paperLantern(422, 362, 0.42, '#ffd76a')}${paperLantern(466, 368, 0.42, '#ff9d5c')}${paperLantern(510, 362, 0.42, '#c39bff')}
    ${fruitPile(398, 392, ['#e84a4a', '#f2a03d', '#e84a4a'], 6, mutated.has('market-apples'))}
    ${fruitPile(492, 394, ['#f2c53d', '#a8d94e', '#f2c53d'], 5)}
    ${mutated.has('market-bottle') ? '' : bottle(584, 378, 0.95, '#2f7f6e')}
    ${bottle(556, 382, 0.8, '#7a4fd0')}
    <path d="M386 360 h64 l-8 34 h-48 Z" fill="#9a6a42" stroke="#5f3d24" stroke-width="2.4"/>
    <path d="M390 372 h56 M394 384 h48" stroke="#6e4a2c" stroke-width="3"/>
  </g>`;
}

function cobbledGround(mutated) {
  const cobbles = seededScatter(41, 46, (a, b) => {
    const x = 16 + a * 608, y = 478 + b * 72, rx = 22 + a * 20;
    return `<ellipse cx="${Math.round(x)}" cy="${Math.round(y)}" rx="${Math.round(rx)}" ry="9" fill="rgba(190,170,220,.13)" stroke="rgba(20,14,40,.35)" stroke-width="1.6"/>`;
  });
  const puddle = mutated.has('market-puddle')
    ? `<ellipse cx="322" cy="528" rx="52" ry="11" fill="rgba(140,190,240,.4)"/><ellipse cx="306" cy="525" rx="20" ry="4" fill="rgba(255,220,150,.55)"/>`
    : `<ellipse cx="322" cy="528" rx="34" ry="8" fill="rgba(140,190,240,.3)"/>`;
  return `<rect x="0" y="462" width="640" height="98" fill="#3d2c52"/>
    <path d="M0 462 H640 L640 478 Q320 458 0 478 Z" fill="#4a3763"/>${cobbles}${puddle}
    <ellipse cx="150" cy="500" rx="150" ry="26" fill="rgba(255,170,80,.14)"/>
    <ellipse cx="492" cy="500" rx="150" ry="26" fill="rgba(255,170,80,.12)"/>`;
}

export function renderNightMarket(prefix, mutated) {
  const defs = skyGradient(prefix, 'sky', '#171233', '#5a2a5e')
    + radialGlow(prefix, 'glow', '#ffb03a');
  const pigeon = mutated.has('market-pigeon')
    ? `<g><ellipse cx="330" cy="104" rx="17" ry="11" fill="#8fa3b8"/><circle cx="346" cy="96" r="8" fill="#a8bccd"/>
       <path d="M353 96 l11 3 -11 4 Z" fill="#e8912d"/><circle cx="348" cy="94" r="1.8" fill="#1c2430"/>
       <path d="M315 102 l-16 -7 v14 Z" fill="#71879c"/><path d="M332 114 v9 M340 114 v9" stroke="#e8912d" stroke-width="2.6"/></g>`
    : '';
  const body = `
    <rect width="640" height="560" fill="url(#${prefix}-sky)"/>
    ${starField(7, 70, 640, 210)}
    ${glowHalo(prefix, 552, 76, 74)}
    ${crescentMoon(552, 76, mutated.has('market-moon') ? 26 : 34)}
    ${rooftopHouses(mutated)}
    ${pigeon}
    ${stringLights(6, 176, 322, 150, 66, 11, BULBS, mutated.has('market-bulb') ? 5 : -1)}
    ${stringLights(322, 150, 636, 182, 62, 11, [...BULBS].reverse())}
    ${buntingFlags(mutated)}
    ${cobbledGround(mutated)}
    ${leftStall(mutated).replaceAll('url(#P-glow)', `url(#${prefix}-glow)`)}
    ${rightStall(mutated).replaceAll('url(#P-glow)', `url(#${prefix}-glow)`)}
    ${woodenCrate(282, 474, 76, 58)}
    ${fruitPile(296, 470, ['#a8d94e', '#f2c53d'], 3)}
    ${barrel(596, 540, 0.92)}
    ${sittingCat(150, 540, 0.95, '#2e2a3e', '#ffd76a', !mutated.has('market-cat'))}
    <ellipse cx="150" cy="544" rx="46" ry="8" fill="rgba(10,6,24,.45)"/>
    ${paperLantern(322, 300, 0.8, '#c39bff')}`;
  return sceneSvg(prefix, defs, body, 'Lantern-lit night market street with two food stalls');
}
