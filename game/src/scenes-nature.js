// scenes-nature.js — Scene 3: greenhouse, Scene 5: harbour at dawn,
// Scene 6: the little train station. Same contract as the other scene files:
// one drawing function per scene, `mutated` selects the right panel's changes.

import {
  skyGradient, radialGlow, glowHalo, paperLantern, stringLights, glassJar,
  pottedPlant, butterfly, sittingCat, gull, barrel, hangingSign, roundClock,
  suitcase, woodenCrate, crescentMoon, starField, sceneSvg, seededScatter,
} from './art-primitives.js';

/* ------------------------------ Greenhouse -------------------------------- */

function greenhouseGlass(mutated) {
  let panes = '';
  for (let i = 0; i <= 6; i++) {
    panes += `<path d="M${40 + i * 93} 470 V190 Q${40 + i * 93} 84 320 62 Q${600 - (6 - i) * 0} 84 600 190" fill="none" stroke="rgba(220,245,235,.5)" stroke-width="3"/>`;
  }
  let arcs = '';
  for (const y of [150, 226, 308, 392]) {
    arcs += `<path d="M40 ${y + 60} Q320 ${y - 44} 600 ${y + 60}" fill="none" stroke="rgba(220,245,235,.42)" stroke-width="3"/>`;
  }
  const bird = mutated.has('gh-bird') ? '' :
    `<g><ellipse cx="492" cy="128" rx="15" ry="10" fill="#5a7ab8"/><circle cx="506" cy="120" r="8" fill="#7a9ad0"/>
      <path d="M513 120 l11 3 -11 4 Z" fill="#e8912d"/><circle cx="508" cy="118" r="1.8" fill="#1c2430"/>
      <path d="M478 126 l-15 -6 v13 Z" fill="#46639c"/><path d="M492 138 v10 M500 138 v10" stroke="#8a5a34" stroke-width="2.6"/></g>`;
  return `<path d="M40 470 V200 Q40 70 320 52 Q600 70 600 200 V470 Z" fill="rgba(190,235,220,.16)"/>
    ${panes}${arcs}
    <path d="M40 470 V200 Q40 70 320 52 Q600 70 600 200 V470" fill="none" stroke="#2f5a4a" stroke-width="9"/>
    <path d="M320 52 V470 M40 470 H600" stroke="#2f5a4a" stroke-width="6"/>
    ${bird}`;
}

function greenhouseBenches(mutated) {
  const bench = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="14" rx="4" fill="#6e4a2c" stroke="#422818" stroke-width="2.4"/>
    <path d="M${x + 14} ${y + 14} v44 M${x + w - 14} ${y + 14} v44" stroke="#422818" stroke-width="8"/>
    <path d="M${x} ${y + 34} h${w}" stroke="#54371f" stroke-width="5"/>`;
  return `<g>
    ${bench(52, 386, 250)}${bench(338, 386, 250)}
    ${pottedPlant(96, 386, 0.95, '#2f8f5a', '#b85c38', '#ff9db4')}
    ${pottedPlant(176, 386, 1.1, '#3fae6e', '#7a4a6e', mutated.has('gh-flowers') ? null : '#ffd76a')}
    ${pottedPlant(258, 386, 0.85, '#2f7a4a', '#c98a2d', '#c39bff')}
    ${pottedPlant(384, 386, 1.0, '#3f8f5a', '#b5522f', '#ff8a5c')}
    ${mutated.has('gh-pot') ? '' : pottedPlant(466, 386, 0.88, '#57b877', '#2f6e7a', '#ff9db4')}
    ${pottedPlant(546, 386, 1.05, '#2f8f5a', '#8a5a34', '#f6e3c2')}
    ${bench(96, 492, 190)}${bench(356, 492, 190)}
    ${pottedPlant(140, 492, 0.8, '#3fae6e', '#b85c38', null)}
    ${pottedPlant(222, 492, 0.72, '#2f8f5a', '#7a4a6e', '#ff6b81')}
    ${glassJar(404, 462, 0.9, mutated.has('gh-jar') ? '#c93b4e' : '#a8d94e')}
    ${pottedPlant(492, 492, 0.8, '#57b877', '#b5522f', '#ffd76a')}
  </g>`;
}

export function renderGreenhouse(prefix, mutated) {
  const defs = skyGradient(prefix, 'sky', '#bfe8d8', '#e8f6d8') + radialGlow(prefix, 'glow', '#ffe9a8');
  const canColour = mutated.has('gh-can') ? '#c65b7c' : '#2f8f8a';
  const hanging = [150, 320, 490].filter((_, i) => !(mutated.has('gh-hanging') && i === 1))
    .map((x, i) => `<line x1="${x}" y1="66" x2="${x}" y2="${128 + i * 12}" stroke="#2f5a4a" stroke-width="3"/>
      ${pottedPlant(x, 196 + i * 12, 0.78, '#3fae6e', ['#b85c38', '#7a4a6e', '#2f6e7a'][i], '#ff9db4')}`).join('');
  const body = `
    <rect width="640" height="560" fill="url(#${prefix}-sky)"/>
    ${glowHalo(prefix, 108, 96, 96)}
    <circle cx="108" cy="96" r="${mutated.has('gh-sun') ? 30 : 40}" fill="#ffd76a" stroke="#e8a13c" stroke-width="4"/>
    <path d="M0 470 Q160 420 340 452 Q520 420 640 458 V560 H0 Z" fill="#7ab86e"/>
    <path d="M0 500 Q220 466 640 498 V560 H0 Z" fill="#5a9a52"/>
    ${seededScatter(17, 60, (a, b) => `<circle cx="${Math.round(a * 640)}" cy="${Math.round(486 + b * 66)}" r="${2 + a * 3}" fill="${['#ff9db4', '#ffd76a', '#ffffff'][Math.floor(a * 3) % 3]}" opacity=".85"/>`)}
    ${stringLights(70, 150, 570, 150, 54, 13, ['#ffd76a', '#ff9db4', '#a8e8c8'])}
    <path d="M52 452 Q44 300 96 196 M588 452 Q596 300 544 196" fill="none" stroke="#2f7a4a" stroke-width="6" stroke-linecap="round"/>
    ${[0,1,2,3,4,5].map((i) => `<circle cx="${58 + i * 7}" cy="${420 - i * 42}" r="13" fill="${i % 2 ? '#3fae6e' : '#2f8f5a'}"/><circle cx="${582 - i * 7}" cy="${420 - i * 42}" r="13" fill="${i % 2 ? '#2f8f5a' : '#3fae6e'}"/>`).join('')}
    ${greenhouseGlass(mutated)}
    ${hanging}
    ${hangingSign(252, 238, 136, mutated.has('gh-sign') ? 'ORCHIDS' : 'FERNS', '#2f5a4a', '#d8f3c8')}
    ${greenhouseBenches(mutated)}
    <g><path d="M286 512 l8 -44 h52 l8 44 Z" fill="${canColour}" stroke="rgba(30,60,60,.5)" stroke-width="2.6"/>
      <path d="M346 478 l44 -26 l8 12 l-40 30 Z" fill="${canColour}"/>
      <circle cx="402" cy="458" r="11" fill="#8a8f96"/><path d="M286 486 q-30 -6 -34 -34" fill="none" stroke="${canColour}" stroke-width="9"/>
      <path d="M404 472 q4 12 -2 20 M416 466 q6 12 0 22" stroke="rgba(90,170,230,.8)" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    ${butterfly(196, 268, 1.05, mutated.has('gh-butterfly') ? '#3fbfae' : '#ff8a3c')}
    ${butterfly(478, 300, 0.85, mutated.has('gh-butterfly2') ? '#ffd76a' : '#c39bff')}
    ${butterfly(356, 168, 0.7, '#ff6b81')}
    ${sittingCat(70, 548, 0.8, '#3a4a3a', '#bfe8a8', !mutated.has('gh-cat'))}
    <path d="M520 512 q40 -18 84 0 l-8 30 h-68 Z" fill="#9a6a42" stroke="#5f3d24" stroke-width="2.6"/>
    <circle cx="548" cy="506" r="13" fill="#e84a4a"/><circle cx="576" cy="502" r="13" fill="#f2a03d"/>${mutated.has('gh-basket') ? '' : '<circle cx="562" cy="488" r="12" fill="#a8d94e"/>'} `;
  return sceneSvg(prefix, defs, body, 'Sunny greenhouse full of potted plants and butterflies');
}

/* -------------------------------- Harbour --------------------------------- */

function harbourSea(mutated) {
  let waves = '';
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      const x = col * 86 + (row % 2) * 40, y = 356 + row * 30;
      waves += `<path d="M${x} ${y} q20 -12 42 0 q20 10 42 0" fill="none" stroke="rgba(220,245,255,.5)" stroke-width="3.4" stroke-linecap="round"/>`;
    }
  }
  const sparkle = seededScatter(43, 40, (a, b) =>
    `<path d="M${Math.round(a * 640)} ${Math.round(340 + b * 150)} h${10 + a * 22}" stroke="rgba(255,214,140,.65)" stroke-width="3" stroke-linecap="round"/>`);
  return `<rect x="0" y="322" width="640" height="238" fill="#2f6e8a"/>
    <path d="M0 322 H640 V356 Q320 336 0 356 Z" fill="#3a84a3"/>${waves}${sparkle}
    <path d="M120 322 L196 560 H96 L60 322 Z" fill="rgba(255,190,110,.2)"/>`;
}

function fishingBoat(x, y, s, sail, hull, flagColour) {
  return `<g>
    <path d="M${x - 62 * s} ${y} h${124 * s} l${-18 * s} ${34 * s} h${-88 * s} Z" fill="${hull}" stroke="rgba(40,24,18,.55)" stroke-width="${2.6 * s}"/>
    <path d="M${x - 62 * s} ${y + 10 * s} h${124 * s}" stroke="#f3e3c2" stroke-width="${5 * s}"/>
    <line x1="${x}" y1="${y}" x2="${x}" y2="${y - 118 * s}" stroke="#5a3d2a" stroke-width="${6 * s}"/>
    <path d="M${x + 5 * s} ${y - 114 * s} L${x + 5 * s} ${y - 14 * s} L${x + 56 * s} ${y - 14 * s} Z" fill="${sail}" stroke="rgba(90,60,40,.4)" stroke-width="${2 * s}"/>
    <path d="M${x - 5 * s} ${y - 104 * s} L${x - 5 * s} ${y - 14 * s} L${x - 44 * s} ${y - 14 * s} Z" fill="#f6ecd8" stroke="rgba(90,60,40,.4)" stroke-width="${2 * s}"/>
    <path d="M${x} ${y - 118 * s} h${30 * s} l${-8 * s} ${9 * s} l${8 * s} ${9 * s} h${-30 * s} Z" fill="${flagColour}"/>
    <circle cx="${x - 26 * s}" cy="${y + 20 * s}" r="${7 * s}" fill="#f3e3c2"/><circle cx="${x + 4 * s}" cy="${y + 20 * s}" r="${7 * s}" fill="#f3e3c2"/><circle cx="${x + 32 * s}" cy="${y + 20 * s}" r="${7 * s}" fill="#f3e3c2"/>
    <ellipse cx="${x}" cy="${y + 44 * s}" rx="${70 * s}" ry="${8 * s}" fill="rgba(220,245,255,.35)"/>
  </g>`;
}

function lighthouse(mutated) {
  const stripe = mutated.has('hb-lighthouse') ? '#2f8f8a' : '#c93b4e';
  return `<g>
    <path d="M492 470 L512 210 h52 l20 260 Z" fill="#f6ecd8" stroke="rgba(80,50,40,.5)" stroke-width="3"/>
    <path d="M504 300 h68 l5 52 h-78 Z" fill="${stripe}"/>
    <path d="M498 398 h80 l4 52 h-88 Z" fill="${stripe}"/>
    <rect x="504" y="178" width="68" height="36" rx="6" fill="#38283a"/>
    <rect x="518" y="184" width="40" height="24" rx="4" fill="${mutated.has('hb-lamp') ? '#5a5a6e' : '#ffd76a'}"/>
    <path d="M496 178 L538 138 L580 178 Z" fill="#38283a"/>
    <circle cx="538" cy="132" r="8" fill="#c93b4e"/>
    <path d="M504 214 h68" stroke="#38283a" stroke-width="7"/>
    <rect x="528" y="330" width="20" height="30" rx="9" fill="#38283a"/>
    <path d="M470 470 q68 -30 136 0 l10 34 h-156 Z" fill="#5a5a6e"/>
    <path d="M486 486 q20 -12 40 0 M546 492 q20 -12 40 0" stroke="#43435a" stroke-width="5" fill="none"/>
  </g>`;
}

export function renderHarbour(prefix, mutated) {
  const defs = skyGradient(prefix, 'sky', '#7ab8d8', '#ffd9a8') + radialGlow(prefix, 'glow', '#ffd76a');
  const body = `
    <rect width="640" height="560" fill="url(#${prefix}-sky)"/>
    ${glowHalo(prefix, 158, 300, 120)}
    <circle cx="158" cy="302" r="${mutated.has('hb-sun') ? 34 : 46}" fill="#ffb03a" stroke="#e8912d" stroke-width="4"/>
    <g fill="rgba(255,244,230,.9)">
      <ellipse cx="110" cy="92" rx="66" ry="22"/><ellipse cx="158" cy="78" rx="46" ry="20"/>
      <ellipse cx="420" cy="70" rx="58" ry="19"/><ellipse cx="462" cy="58" rx="38" ry="16"/>
      <ellipse cx="286" cy="140" rx="50" ry="16"/></g>
    <path d="M0 322 L120 262 L268 306 L400 268 L520 312 L640 282 V322 Z" fill="#5a7a8a" opacity=".75"/>
    ${gull(238, 108, 1.0, '#f4f6f8', !mutated.has('hb-gull'))}
    ${gull(344, 162, 0.78)}
    ${gull(96, 186, 0.66)}
    <g opacity=".8"><path d="M28 318 l14 -34 l14 34 Z" fill="#f6ecd8"/><path d="M18 318 h48 l-8 12 h-32 Z" fill="#5a4a6e"/>
      <path d="M368 312 l11 -27 l11 27 Z" fill="#ffd9de"/><path d="M360 312 h38 l-6 10 h-26 Z" fill="#46639c"/></g>
    <g>${[0,1,2].map((i) => `<g><rect x="${26 + i * 52}" y="${268 - i * 12}" width="40" height="34" fill="${['#f2d8b8','#f6c8c8','#c8e0d8'][i]}"/><path d="M${20 + i * 52} ${268 - i * 12} l26 -18 l26 18 Z" fill="#8a4a3a"/><rect x="${40 + i * 52}" y="${280 - i * 12}" width="11" height="13" fill="#ffd76a"/></g>`).join('')}</g>
    <path d="M518 196 L300 262 L318 300 L518 222 Z" fill="rgba(255,230,160,.20)"/>
    ${harbourSea(mutated)}
    ${fishingBoat(196, 404, 1.12, mutated.has('hb-sail') ? '#3fbfae' : '#ff9db4', '#8a4a3a', mutated.has('hb-flag') ? '#ffd76a' : '#c93b4e')}
    ${mutated.has('hb-boat') ? '' : fishingBoat(420, 452, 0.72, '#f6e3c2', '#2f6e7a', '#2f8f6e')}
    ${lighthouse(mutated)}
    <rect x="0" y="498" width="470" height="62" fill="#6e4a2c"/>
    <path d="M0 514 h470 M0 534 h470" stroke="#4c3220" stroke-width="4"/>
    ${[40, 150, 262, 372].map((x) => `<rect x="${x}" y="470" width="18" height="58" fill="#54371f"/><circle cx="${x + 9}" cy="470" r="12" fill="#6e4a2c"/>`).join('')}
    ${barrel(66, 540, 0.95)}${mutated.has('hb-barrel') ? '' : barrel(122, 544, 0.82, '#7a5232')}
    ${woodenCrate(196, 486, 82, 56)}
    ${mutated.has('hb-fish') ? '' : `<g><path d="M214 486 q14 -16 32 -8 q16 6 12 18 q-22 10 -44 -10" fill="#a8c8d8" stroke="#5a7a8a" stroke-width="2.4"/>
      <circle cx="226" cy="484" r="3" fill="#26303c"/><path d="M252 480 l16 -10 v20 Z" fill="#7aa8bc"/></g>`}
    <g fill="none" stroke="${mutated.has('hb-rope') ? '#3fbfae' : '#c9a86a'}" stroke-width="6">
      <circle cx="356" cy="522" r="26"/><circle cx="356" cy="522" r="16"/><circle cx="356" cy="522" r="7"/></g>
    ${hangingSign(300, 420, 96, mutated.has('hb-sign') ? 'FISH' : 'PIER 9', '#2f4a5e', '#d8f3ff')}
    ${sittingCat(438, 548, 0.78, '#4a3a2e', '#ffd76a', !mutated.has('hb-cat'))}
    ${paperLantern(36, 452, 0.72, '#ffb03a')}`;
  return sceneSvg(prefix, defs, body, 'Harbour at dawn with fishing boats and a lighthouse');
}

/* -------------------------------- Station --------------------------------- */

function stationTrain(mutated) {
  let windows = '';
  for (let i = 0; i < 6; i++) {
    const lit = !(mutated.has('st-window') && i === 3);
    windows += `<rect x="${86 + i * 76}" y="252" width="54" height="58" rx="9"
        fill="${lit ? '#ffd98a' : '#3a4258'}" stroke="#26303c" stroke-width="4"/>
      ${lit ? `<circle cx="${104 + i * 76}" cy="282" r="11" fill="#8a5a44"/><path d="M${90 + i * 76} 310 q14 -16 28 0 Z" fill="#5a4a8a"/>` : ''}`;
  }
  const wheel = (x) => `<circle cx="${x}" cy="392" r="27" fill="#26303c"/><circle cx="${x}" cy="392" r="11" fill="#8a8f96"/>
    <path d="M${x - 24} 392 h48 M${x} 368 v48" stroke="#4a525e" stroke-width="6"/>`;
  return `<g>
    <rect x="52" y="222" width="500" height="140" rx="26" fill="#2f6e7a" stroke="#1e4750" stroke-width="4"/>
    <rect x="52" y="222" width="500" height="34" rx="17" fill="#3a8a99"/>
    <rect x="52" y="330" width="500" height="32" fill="#c93b4e"/>
    ${windows}
    <rect x="492" y="246" width="44" height="116" rx="10" fill="#25606c" stroke="#1e4750" stroke-width="4"/>
    <rect x="500" y="258" width="28" height="44" rx="6" fill="#ffd98a" stroke="#26303c" stroke-width="3.4"/>
    <circle cx="526" cy="322" r="5" fill="#e8c87a"/>
    ${wheel(118)}${wheel(206)}${wheel(392)}${wheel(480)}
    <path d="M40 420 H600 M40 434 H600" stroke="#8a8f96" stroke-width="6"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<rect x="${52 + i * 58}" y="414" width="34" height="26" rx="4" fill="#5a4632"/>`).join('')}
    <path d="M560 250 q34 10 30 52 q-2 34 -30 44" fill="none" stroke="rgba(240,244,248,.75)" stroke-width="9" stroke-linecap="round"/>
  </g>`;
}

export function renderStation(prefix, mutated) {
  const defs = skyGradient(prefix, 'sky', '#2a2a52', '#7a4a6e') + radialGlow(prefix, 'glow', '#ffca6a');
  const pigeon = mutated.has('st-pigeon') ? '' :
    `<g><ellipse cx="150" cy="452" rx="16" ry="11" fill="#8fa3b8"/><circle cx="165" cy="444" r="8" fill="#a8bccd"/>
      <path d="M172 444 l11 3 -11 4 Z" fill="#e8912d"/><circle cx="167" cy="442" r="1.8" fill="#1c2430"/>
      <path d="M135 450 l-16 -6 v13 Z" fill="#71879c"/><path d="M150 462 v9 M158 462 v9" stroke="#e8912d" stroke-width="2.6"/></g>`;
  const body = `
    <rect width="640" height="560" fill="url(#${prefix}-sky)"/>
    ${starField(13, 46, 640, 150)}
    ${crescentMoon(74, 66, 26, '#ffe9a8', '#2a2a52')}
    <path d="M0 196 L120 132 L300 178 L470 124 L640 180 V240 H0 Z" fill="#33254e"/>
    <rect x="0" y="188" width="640" height="26" fill="#4a3428"/>
    ${stringLights(16, 214, 624, 214, 34, 15, ['#ffd76a', '#ff9d5c', '#7fe0c3'])}
    ${hangingSign(226, 96, 188, mutated.has('st-sign') ? 'NORTHBOUND' : 'PLATFORM 2', '#2c2444')}
    ${roundClock(556, 118, 44, mutated.has('st-clock') ? 330 : 245, mutated.has('st-clock') ? 30 : 355)}
    <g>${glowHalo(prefix, 120, 128, 62)}
      <path d="M120 214 v-70" stroke="#26303c" stroke-width="7"/>
      <path d="M92 144 L120 104 L148 144 Z" fill="${mutated.has('st-lamp') ? '#2f8f6e' : '#c93b4e'}"/>
      <circle cx="120" cy="150" r="12" fill="#ffe9a8"/></g>
    ${stationTrain(mutated)}
    <rect x="0" y="440" width="640" height="120" fill="#4a3a52"/>
    <path d="M0 440 H640" stroke="#e8c87a" stroke-width="7" stroke-dasharray="26 16"/>
    ${seededScatter(53, 34, (a, b) => `<ellipse cx="${Math.round(a * 640)}" cy="${Math.round(466 + b * 84)}" rx="${16 + a * 18}" ry="6" fill="rgba(220,200,240,.12)"/>`)}
    <g><rect x="330" y="470" width="150" height="14" rx="5" fill="#7d4e34"/>
      <rect x="330" y="440" width="150" height="12" rx="5" fill="#7d4e34"/>
      <path d="M344 484 v36 M466 484 v36 M344 452 v18 M466 452 v18" stroke="#4c3220" stroke-width="8"/>
      ${mutated.has('st-book') ? '' : `<g transform="rotate(-8 392 462)"><rect x="368" y="450" width="48" height="16" rx="3" fill="#a63d40"/><rect x="374" y="454" width="36" height="4" fill="#f3dfae"/></g>`}
    </g>
    ${suitcase(196, 478, 104, 62, mutated.has('st-suitcase') ? '#2f6e7a' : '#b5522f')}
    ${suitcase(222, 432, 76, 48, mutated.has('st-case2') ? '#c98a2d' : '#5a4a8a')}
    ${pottedPlant(574, 540, 0.92, '#3f8f5a', '#b85c38', mutated.has('st-plant') ? null : '#ff9db4')}
    ${pigeon}
    ${sittingCat(84, 548, 0.8, '#2e2a3e', '#ffd76a', !mutated.has('st-cat'))}
    <g><rect x="500" y="452" width="86" height="58" rx="7" fill="#f6ecd8" stroke="#8a7a5a" stroke-width="3"/>
      <path d="M512 468 h62 M512 484 h44" stroke="#8a7a5a" stroke-width="4"/>
      <circle cx="566" cy="496" r="9" fill="${mutated.has('st-stamp') ? '#2f8f6e' : '#c93b4e'}"/></g>
    ${paperLantern(448, 150, 0.7, mutated.has('st-lantern') ? '#3fbfae' : '#ffb03a')}`;
  return sceneSvg(prefix, defs, body, 'Little train station platform at dusk with a waiting train');
}
