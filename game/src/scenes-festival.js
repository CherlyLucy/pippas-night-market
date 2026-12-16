// scenes-festival.js — Scene 7: the toy workshop, Scene 8: the lantern
// festival. Same contract as the other scene files: one drawing function
// per scene, `mutated` selects the right panel's changes, and every
// difference id in differences.js flips exactly one visible thing.

import {
  skyGradient, radialGlow, glowHalo, paperLantern, stringLights,
  pottedPlant, sittingCat, hangingSign, roundClock, woodenCrate,
  crescentMoon, starField, sceneSvg, seededScatter, stripedAwning,
} from './art-primitives.js';

/* ----------------------------- Toy workshop ------------------------------- */

function toyShelf(y, w = 560) {
  return `<rect x="40" y="${y}" width="${w}" height="13" rx="4" fill="#7a4a2e" stroke="#4a2c18" stroke-width="2.4"/>
    <path d="M64 ${y + 13} l-10 22 M576 ${y + 13} l10 22" stroke="#4a2c18" stroke-width="7" stroke-linecap="round"/>`;
}

function rocket(x, y, body) {
  return `<g><path d="M${x} ${y - 62} q20 24 18 58 l-4 34 h-28 l-4 -34 q-2 -34 18 -58 Z" fill="${body}" stroke="rgba(60,30,40,.5)" stroke-width="2.6"/>
    <circle cx="${x}" cy="${y - 18}" r="11" fill="#bfe8f2" stroke="#4a6a7a" stroke-width="3"/>
    <path d="M${x - 18} ${y + 8} q-24 10 -22 34 l22 -8 Z M${x + 18} ${y + 8} q24 10 22 34 l-22 -8 Z" fill="#e84a4a"/>
    <path d="M${x - 10} ${y + 34} q10 26 20 0 q-4 20 -10 30 q-6 -10 -10 -30 Z" fill="#ffb03a"/>
    <path d="M${x - 17} ${y - 34} q17 -9 34 0" fill="none" stroke="#fff3d6" stroke-width="5"/></g>`;
}

function robot(x, y, mutated) {
  const eye = mutated.has('toy-robot') ? '#5a6a72' : '#ffd76a';
  return `<g><line x1="${x}" y1="${y - 78}" x2="${x}" y2="${y - 58}" stroke="#7a8a92" stroke-width="4"/>
    <circle cx="${x}" cy="${y - 84}" r="7" fill="#e84a4a"/>
    <rect x="${x - 26}" y="${y - 58}" width="52" height="42" rx="9" fill="#9ab8c4" stroke="#4a6a72" stroke-width="2.6"/>
    <circle cx="${x - 12}" cy="${y - 40}" r="6" fill="${eye}"/><circle cx="${x + 12}" cy="${y - 40}" r="6" fill="${eye}"/>
    <path d="M${x - 12} ${y - 26} h24" stroke="#4a6a72" stroke-width="4" stroke-linecap="round"/>
    <rect x="${x - 30}" y="${y - 14}" width="60" height="46" rx="8" fill="#7a9aae" stroke="#4a6a72" stroke-width="2.6"/>
    <circle cx="${x - 13}" cy="${y + 2}" r="6" fill="#e84a4a"/><circle cx="${x + 4}" cy="${y + 2}" r="6" fill="#57b877"/><circle cx="${x + 19}" cy="${y + 2}" r="5" fill="#ffd76a"/>
    <path d="M${x - 30} ${y - 4} q-22 8 -18 30 M${x + 30} ${y - 4} q22 8 18 30" fill="none" stroke="#7a9aae" stroke-width="10" stroke-linecap="round"/>
    <path d="M${x - 14} ${y + 32} v18 M${x + 14} ${y + 32} v18" stroke="#5a7a8a" stroke-width="11" stroke-linecap="round"/></g>`;
}

function teddy(x, y, bow) {
  return `<g><circle cx="${x - 24}" cy="${y - 52}" r="13" fill="#a8703f"/><circle cx="${x + 24}" cy="${y - 52}" r="13" fill="#a8703f"/>
    <circle cx="${x - 24}" cy="${y - 52}" r="6" fill="#e8c49a"/><circle cx="${x + 24}" cy="${y - 52}" r="6" fill="#e8c49a"/>
    <ellipse cx="${x}" cy="${y + 6}" rx="34" ry="40" fill="#b87f47"/>
    <ellipse cx="${x}" cy="${y + 14}" rx="20" ry="26" fill="#e8c49a"/>
    <circle cx="${x}" cy="${y - 34}" r="28" fill="#b87f47"/>
    <ellipse cx="${x}" cy="${y - 24}" rx="13" ry="9" fill="#e8c49a"/>
    <circle cx="${x - 10}" cy="${y - 40}" r="3.4" fill="#2c1c10"/><circle cx="${x + 10}" cy="${y - 40}" r="3.4" fill="#2c1c10"/>
    <ellipse cx="${x}" cy="${y - 28}" rx="5" ry="3.6" fill="#5a3a22"/>
    <path d="M${x} ${y - 8} l-20 -11 v22 Z M${x} ${y - 8} l20 -11 v22 Z" fill="${bow}"/><circle cx="${x}" cy="${y - 8}" r="5.5" fill="${bow}"/>
    <path d="M${x - 32} ${y - 6} q-24 16 -16 36 M${x + 32} ${y - 6} q24 16 16 36" fill="none" stroke="#a8703f" stroke-width="15" stroke-linecap="round"/>
    <ellipse cx="${x - 26}" cy="${y + 44}" rx="16" ry="10" fill="#a8703f"/><ellipse cx="${x + 26}" cy="${y + 44}" rx="16" ry="10" fill="#a8703f"/></g>`;
}

function toyTrain(x, y, carriage) {
  return `<g><rect x="${x}" y="${y - 34}" width="62" height="34" rx="6" fill="#3f8f6e" stroke="rgba(30,60,40,.5)" stroke-width="2.4"/>
    <rect x="${x + 38}" y="${y - 58}" width="26" height="26" rx="4" fill="#2f7a5a"/>
    <rect x="${x + 44}" y="${y - 53}" width="14" height="13" fill="#ffe9a8"/>
    <path d="M${x + 6} ${y - 34} v-18 h14 v18 Z" fill="#e84a4a"/><circle cx="${x + 13}" cy="${y - 60}" r="7" fill="rgba(240,240,245,.85)"/><circle cx="${x + 4}" cy="${y - 72}" r="9" fill="rgba(240,240,245,.65)"/>
    <rect x="${x + 70}" y="${y - 28}" width="54" height="28" rx="6" fill="${carriage}" stroke="rgba(60,30,40,.5)" stroke-width="2.4"/>
    <rect x="${x + 78}" y="${y - 22}" width="13" height="12" fill="#ffe9a8"/><rect x="${x + 100}" y="${y - 22}" width="13" height="12" fill="#ffe9a8"/>
    ${[14, 46, 84, 112].map((dx) => `<circle cx="${x + dx}" cy="${y + 4}" r="9" fill="#3a3a4a" stroke="#c9a86a" stroke-width="3"/>`).join('')}
    <path d="M${x - 8} ${y + 13} h142" stroke="#8a6a4a" stroke-width="5"/></g>`;
}

function blocks(x, y, mutated) {
  const block = (bx, by, letter, colour) => `<g><rect x="${bx}" y="${by}" width="42" height="42" rx="6" fill="${colour}" stroke="rgba(60,30,20,.45)" stroke-width="2.4"/>
    <rect x="${bx + 5}" y="${by + 5}" width="32" height="32" rx="4" fill="none" stroke="#fff3d6" stroke-width="2.4"/>
    <text x="${bx + 21}" y="${by + 31}" text-anchor="middle" font-size="24" font-weight="800" fill="#fff8e6" font-family="Georgia, serif">${letter}</text></g>`;
  return `${block(x, y, 'P', '#e84a4a')}${block(x + 46, y, 'I', '#3f8f8a')}${mutated.has('toy-blocks') ? '' : block(x + 23, y - 44, 'P', '#ffb03a')}`;
}

export function renderWorkshop(prefix, mutated) {
  const defs = skyGradient(prefix, 'sky', '#4a2c4e', '#2c1c3a') + radialGlow(prefix, 'glow', '#ffb03a');
  const kiteColour = mutated.has('toy-kite') ? '#3fbfae' : '#ff6b81';
  const drumColour = mutated.has('toy-drum') ? '#7a4a9e' : '#c62f45';
  const ballStripe = mutated.has('toy-ball') ? '#3f8f8a' : '#e84a4a';
  const mane = mutated.has('toy-horse') ? '#3fbfae' : '#e84a4a';
  const body = `
    <rect width="640" height="560" fill="url(#${prefix}-sky)"/>
    ${seededScatter(31, 46, (a, b) => `<circle cx="${Math.round(a * 640)}" cy="${Math.round(b * 150)}" r="${1 + a * 2}" fill="#ffe9b8" opacity="${.25 + a * .5}"/>`)}
    <path d="M0 470 H640 V560 H0 Z" fill="#3a2440"/>
    <path d="M0 470 H640" stroke="#5a3a5e" stroke-width="6"/>
    ${seededScatter(7, 26, (a, b) => `<ellipse cx="${Math.round(a * 640)}" cy="${486 + Math.round(b * 62)}" rx="${26 + a * 30}" ry="8" fill="rgba(255,215,160,.07)"/>`)}
    <rect x="36" y="52" width="118" height="128" rx="10" fill="#1d2447" stroke="#7a5a3a" stroke-width="7"/>
    <path d="M95 52 V180 M36 116 H154" stroke="#7a5a3a" stroke-width="5"/>
    ${starField(11, 22, 110, 118)}
    ${crescentMoon(118, 88, 19)}
    ${hangingSign(238, 84, 164, mutated.has('toy-sign') ? 'GAMES' : 'TOYS', '#5a2c3e', '#ffd98a')}
    ${roundClock(556, 118, 40, mutated.has('toy-clock') ? 300 : 40, mutated.has('toy-clock') ? 80 : 210)}
    ${stringLights(30, 196, 610, 196, 40, 15, ['#ffd76a', '#ff9db4', '#a8e8c8', '#c39bff'])}
    ${glowHalo(prefix, 320, 300, 300)}
    ${toyShelf(322)}
    ${rocket(104, 268, mutated.has('toy-rocket') ? '#3fbfae' : '#e8e4f2')}
    ${robot(222, 272, mutated)}
    ${teddy(340, 270, mutated.has('toy-teddy') ? '#3f8f8a' : '#c62f45')}
    ${toyTrain(414, 306, mutated.has('toy-train') ? '#7a4a9e' : '#e8912d')}
    <g><path d="M576 196 l30 44 l-30 44 l-30 -44 Z" fill="${kiteColour}" stroke="rgba(60,20,40,.5)" stroke-width="2.6"/>
      <path d="M576 196 V284 M546 240 H606" stroke="#fff3d6" stroke-width="3"/>
      <path d="M576 284 q-14 30 4 44" fill="none" stroke="#ffd76a" stroke-width="3"/>
      <path d="M572 306 l-13 4 l9 11 Z M582 324 l13 2 l-7 12 Z" fill="#ffd76a"/></g>
    ${toyShelf(452)}
    ${blocks(74, 408, mutated)}
    <g><ellipse cx="262" cy="404" rx="44" ry="13" fill="#f3e3c2" stroke="#8a5a34" stroke-width="3"/>
      <path d="M218 404 v36 q44 15 88 0 v-36 q-44 15 -88 0 Z" fill="${drumColour}"/>
      <path d="M224 414 l14 20 l14 -20 l14 20 l14 -20 l14 20" fill="none" stroke="#ffd76a" stroke-width="4"/>
      <path d="M232 388 l-26 -30 M292 388 l26 -30" stroke="#c9a86a" stroke-width="5" stroke-linecap="round"/>
      <circle cx="204" cy="356" r="8" fill="#e84a4a"/><circle cx="320" cy="356" r="8" fill="#e84a4a"/></g>
    <g><circle cx="388" cy="420" r="34" fill="#f3e3c2" stroke="rgba(90,50,30,.5)" stroke-width="2.6"/>
      <path d="M354 420 a34 34 0 0 1 68 0 Z" fill="${ballStripe}"/>
      <path d="M388 386 q14 34 0 68 M354 420 h68" fill="none" stroke="#8a5a34" stroke-width="3.4"/></g>
    <g><path d="M466 452 q52 -16 104 0" fill="none" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/>
      <path d="M492 436 v-26 M544 436 v-26" stroke="#8a5a34" stroke-width="7"/>
      <ellipse cx="518" cy="392" rx="42" ry="24" fill="#e8e4f2" stroke="rgba(70,50,80,.45)" stroke-width="2.6"/>
      <path d="M548 378 q26 -30 40 -22 q10 6 2 20 q-10 16 -30 14 Z" fill="#e8e4f2" stroke="rgba(70,50,80,.45)" stroke-width="2.6"/>
      <path d="M552 362 q-8 -22 8 -30 q2 16 12 22 q-12 2 -20 8 Z" fill="${mane}"/>
      <circle cx="574" cy="368" r="3.4" fill="#2c1c3a"/>
      <rect x="496" y="366" width="38" height="16" rx="6" fill="#c62f45"/>
      <path d="M486 408 l-14 28 M550 408 l14 28" stroke="#d8d2e8" stroke-width="11" stroke-linecap="round"/>
      <path d="M478 386 q-22 6 -24 30" fill="none" stroke="${mane}" stroke-width="9" stroke-linecap="round"/></g>
    ${paperLantern(176, 140, 0.8, '#ff9d5c')}
    ${paperLantern(452, 140, 0.8, '#3fbfae')}
    ${woodenCrate(540, 486, 72, 52)}
    ${pottedPlant(452, 528, 0.72, '#3f8f5a', '#7a4a6e', '#ff9db4')}
    ${sittingCat(84, 548, 0.85, '#2e2a3e', '#ffd76a', !mutated.has('toy-cat'))}
    <circle cx="196" cy="520" r="15" fill="#3f8f8a"/><path d="M182 512 q14 10 28 0" fill="none" stroke="#fff3d6" stroke-width="4"/>
    <circle cx="300" cy="528" r="11" fill="#ffb03a"/><circle cx="352" cy="516" r="9" fill="#ff6b81"/>`;
  return sceneSvg(prefix, defs, body, 'Toy workshop shelves with a rocket, robot, teddy, train and rocking horse');
}

/* ---------------------------- Lantern festival ---------------------------- */

function ferrisWheel(mutated) {
  const cx = 472, cy = 208, r = 118;
  let spokes = '', cabins = '';
  const colours = ['#ff6b81', '#ffd76a', '#3fbfae', '#c39bff', '#ff9d5c', '#57b877', '#e84a4a', '#4a9ad0'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    spokes += `<line x1="${cx}" y1="${cy}" x2="${Math.round(x)}" y2="${Math.round(y)}" stroke="rgba(255,233,184,.75)" stroke-width="4"/>`;
    const c = mutated.has('fest-wheel') && i === 1 ? '#2c2c4a' : colours[i];
    cabins += `<g><line x1="${Math.round(x)}" y1="${Math.round(y)}" x2="${Math.round(x)}" y2="${Math.round(y + 12)}" stroke="#ffe9b8" stroke-width="3"/>
      <path d="M${Math.round(x - 17)} ${Math.round(y + 12)} h34 l-5 24 h-24 Z" fill="${c}" stroke="rgba(40,20,50,.55)" stroke-width="2.2"/>
      <rect x="${Math.round(x - 9)}" y="${Math.round(y + 17)}" width="18" height="11" rx="2" fill="#ffe9a8"/></g>`;
  }
  let bulbs = '';
  for (let i = 0; i < 24; i++) {
    if (mutated.has('fest-bulb') && i === 9) continue;
    const a = (i / 24) * Math.PI * 2;
    bulbs += `<circle cx="${Math.round(cx + Math.cos(a) * r)}" cy="${Math.round(cy + Math.sin(a) * r)}" r="4.6" fill="${colours[i % 8]}"/>`;
  }
  return `<path d="M${cx} ${cy} L${cx - 66} 452 M${cx} ${cy} L${cx + 66} 452" stroke="#5a4a7a" stroke-width="10" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffe9b8" stroke-width="5"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="none" stroke="rgba(255,233,184,.5)" stroke-width="3"/>
    ${spokes}${bulbs}${cabins}
    <circle cx="${cx}" cy="${cy}" r="17" fill="#ffd76a" stroke="#e8a13c" stroke-width="4"/>`;
}

function carousel(mutated) {
  const roof = mutated.has('fest-carousel') ? '#3f8f8a' : '#c62f45';
  const horse = mutated.has('fest-horse') ? '' :
    `<g><ellipse cx="196" cy="392" rx="26" ry="15" fill="#f3e3c2"/><path d="M214 382 q16 -18 26 -12 q6 4 0 13 q-7 10 -20 8 Z" fill="#f3e3c2"/>
      <path d="M216 372 q-4 -14 6 -19 q1 10 8 14 q-8 1 -14 5 Z" fill="#ff6b81"/><rect x="182" y="376" width="24" height="10" rx="4" fill="#7a4a9e"/>
      <path d="M178 402 l-8 18 M214 402 l8 18" stroke="#e8d8b8" stroke-width="8" stroke-linecap="round"/></g>`;
  return `<path d="M52 300 L150 226 L248 300 Z" fill="${roof}" stroke="rgba(60,20,40,.5)" stroke-width="3"/>
    <path d="M86 274 L150 226 L118 300 Z M182 300 L150 226 L214 274 Z" fill="#fff3d6" opacity=".85"/>
    <circle cx="150" cy="222" r="9" fill="#ffd76a"/>
    <rect x="44" y="298" width="212" height="16" rx="7" fill="#7a3b2e"/>
    ${[76, 118, 182, 224].map((x) => `<line x1="${x}" y1="314" x2="${x}" y2="438" stroke="#c9a86a" stroke-width="5"/>`).join('')}
    <rect x="140" y="314" width="20" height="124" fill="#5a3a6e"/>
    <ellipse cx="150" cy="446" rx="112" ry="16" fill="#4a2c5e" stroke="#7a4a8e" stroke-width="3"/>
    <g><ellipse cx="104" cy="392" rx="26" ry="15" fill="#e8e4f2"/><path d="M122 382 q16 -18 26 -12 q6 4 0 13 q-7 10 -20 8 Z" fill="#e8e4f2"/>
      <path d="M124 372 q-4 -14 6 -19 q1 10 8 14 q-8 1 -14 5 Z" fill="#3fbfae"/><rect x="90" y="376" width="24" height="10" rx="4" fill="#c62f45"/>
      <path d="M86 402 l-8 18 M122 402 l8 18" stroke="#d8d2e8" stroke-width="8" stroke-linecap="round"/></g>
    ${horse}
    ${stringLights(52, 306, 248, 306, 26, 9, ['#ffd76a', '#ff9db4', '#a8e8c8'])}`;
}

function firework(x, y, colour, scale = 1) {
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x1 = x + Math.cos(a) * 14 * scale, y1 = y + Math.sin(a) * 14 * scale;
    const x2 = x + Math.cos(a) * 40 * scale, y2 = y + Math.sin(a) * 40 * scale;
    rays += `<line x1="${Math.round(x1)}" y1="${Math.round(y1)}" x2="${Math.round(x2)}" y2="${Math.round(y2)}" stroke="${colour}" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="${Math.round(x2)}" cy="${Math.round(y2)}" r="3.6" fill="${colour}"/>`;
  }
  return `<g>${rays}<circle cx="${x}" cy="${y}" r="5" fill="#fff8e6"/></g>`;
}

export function renderFestival(prefix, mutated) {
  const defs = skyGradient(prefix, 'sky', '#1d2447', '#4a2c5e') + radialGlow(prefix, 'glow', '#ff9d5c');
  const flag = mutated.has('fest-flag') ? '#2c2c4a' : '#ff6b81';
  const floatColour = mutated.has('fest-lantern') ? '#3fbfae' : '#ff9d5c';
  const balloons = mutated.has('fest-balloons') ? '' :
    `<g><path d="M566 414 q-6 34 -16 52 M586 408 q-2 36 -20 58 M546 410 q4 32 10 56" fill="none" stroke="#ffe9b8" stroke-width="2.4"/>
      <ellipse cx="566" cy="388" rx="21" ry="27" fill="#ff6b81"/><ellipse cx="592" cy="382" rx="19" ry="25" fill="#ffd76a"/>
      <ellipse cx="542" cy="384" rx="18" ry="24" fill="#3fbfae"/>
      <circle cx="558" cy="378" r="5" fill="rgba(255,255,255,.65)"/><circle cx="585" cy="373" r="4.4" fill="rgba(255,255,255,.65)"/></g>`;
  const boatLantern = mutated.has('fest-boat') ? '' : paperLantern(392, 420, 0.72, '#ffd76a');
  const body = `
    <rect width="640" height="560" fill="url(#${prefix}-sky)"/>
    ${starField(23, 70, 640, 300)}
    ${glowHalo(prefix, 88, 82, 84)}
    ${crescentMoon(88, 82, mutated.has('fest-moon') ? 24 : 34)}
    ${firework(302, 88, mutated.has('fest-firework') ? '#3fbfae' : '#ff9db4', 1)}
    ${firework(196, 142, '#ffd76a', 0.66)}
    ${firework(596, 66, '#a8e8c8', 0.6)}
    <path d="M0 452 L60 392 L118 452 L188 402 L262 452 L330 398 L410 452 L486 406 L560 452 L640 410 V560 H0 Z" fill="#241a3e"/>
    ${seededScatter(41, 60, (a, b) => `<rect x="${Math.round(a * 624)}" y="${408 + Math.round(b * 40)}" width="7" height="9" fill="#ffd76a" opacity="${.35 + a * .6}"/>`)}
    ${hangingSign(128, 150, 172, mutated.has('fest-sign') ? 'CARNIVAL' : 'FESTIVAL', '#4a2f5e', '#ffd98a')}
    ${stringLights(16, 216, 330, 196, 52, 13, ['#ffd76a', '#ff9db4', '#a8e8c8', '#c39bff'])}
    <g>${[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const x = 268 + i * 26, y = 196 + Math.sin(i / 6 * Math.PI) * 20;
      const c = i === 3 ? flag : ['#ffd76a', '#3fbfae', '#c39bff', '#ff6b81', '#57b877', '#ff9d5c', '#4a9ad0'][i];
      return `<path d="M${x} ${Math.round(y)} h22 l-11 26 Z" fill="${c}"/>`;
    }).join('')}<path d="M262 194 Q346 238 452 190" fill="none" stroke="#241a30" stroke-width="2.6"/></g>
    ${ferrisWheel(mutated)}
    ${carousel(mutated)}
    <path d="M0 462 H640 V560 H0 Z" fill="#1c3a5e"/>
    <path d="M0 462 H640" stroke="#3fbfae" stroke-width="4" opacity=".7"/>
    ${seededScatter(53, 44, (a, b) => `<path d="M${Math.round(a * 610)} ${478 + Math.round(b * 68)} q14 -7 28 0" fill="none" stroke="rgba(168,232,216,.55)" stroke-width="3.4" stroke-linecap="round"/>`)}
    <g><path d="M318 486 h150 l-22 34 h-104 Z" fill="#7a4a2e" stroke="#4a2c18" stroke-width="2.8"/>
      <path d="M330 498 h126" stroke="#c9a86a" stroke-width="4"/>
      <line x1="392" y1="486" x2="392" y2="396" stroke="#5a3a22" stroke-width="6"/>
      <path d="M392 400 L446 478 H392 Z" fill="#fff3d6" opacity=".92"/>
      <path d="M386 412 L344 478 H386 Z" fill="#ff9db4" opacity=".9"/>
      ${boatLantern}
      <circle cx="352" cy="500" r="6" fill="#ffd76a"/><circle cx="428" cy="500" r="6" fill="#ffd76a"/></g>
    <g><ellipse cx="252" cy="508" rx="30" ry="9" fill="rgba(255,157,92,.35)"/>
      <path d="M232 508 h40 l-7 14 h-26 Z" fill="#7a3b2e"/>${paperLantern(252, 486, 0.62, floatColour)}</g>
    <g><ellipse cx="122" cy="526" rx="24" ry="7" fill="rgba(255,157,92,.3)"/>
      <path d="M106 526 h32 l-6 11 h-20 Z" fill="#7a3b2e"/>${paperLantern(122, 508, 0.5, '#ff6b81')}</g>
    <g><ellipse cx="540" cy="532" rx="24" ry="7" fill="rgba(255,157,92,.3)"/>
      <path d="M524 532 h32 l-6 11 h-20 Z" fill="#7a3b2e"/>${paperLantern(540, 514, 0.5, '#ffd76a')}</g>
    ${balloons}
    ${stripedAwning(496, 428, 118, 30, '#c62f45', '#fff3d6')}
    <rect x="506" y="458" width="98" height="34" rx="5" fill="#5a3a2e"/>
    ${sittingCat(66, 548, 0.85, '#1e1a30', '#ffd76a', !mutated.has('fest-cat'))}
    <path d="M0 540 H180" stroke="#4a3a5e" stroke-width="12"/>`;
  return sceneSvg(prefix, defs, body, 'Lantern festival with a ferris wheel, carousel, fireworks and lantern boats');
}
