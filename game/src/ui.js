// ui.js — everything the player sees: HUD with the big remaining counter,
// the two picture panels with golden found-rings, the campaign map with live
// scene previews, and the pause / how-to / celebration overlays.

import { SCENES, DIFFICULTIES } from './differences.js';
import { remainingCount, formatClock, starRating, totalStars, totalCats, MAX_HEARTS } from './engine.js';

export const $ = (selector, root = document) => root.querySelector(selector);

function heartRow(hearts) {
  let out = '';
  for (let i = 0; i < MAX_HEARTS; i++) {
    out += `<span class="heart ${i < hearts ? 'heart-full' : 'heart-lost'}" aria-hidden="true">♥</span>`;
  }
  return `<span class="hearts" role="img" aria-label="${hearts} of ${MAX_HEARTS} hearts left">${out}</span>`;
}

function progressPips(game) {
  return game.differences.map((d) =>
    `<span class="pip ${game.found.has(d.id) ? 'pip-found' : ''}"></span>`).join('');
}

export function renderHud(game) {
  const remaining = remainingCount(game);
  const timeFraction = game.secondsTotal ? game.secondsLeft / game.secondsTotal : 0;
  const urgent = game.secondsLeft <= 30 && game.screen === 'playing';
  return `
  <div class="hud-left">
    <div class="hud-title">🏮 Pippa's Night Market</div>
    <div class="hud-scene">${game.scene.title} · ${DIFFICULTIES[game.difficulty].name}${game.mode === 'daily' ? ' · Daily' : game.mode === 'endless' ? ` · Endless ${game.endlessRound + 1}` : game.mode === 'rush' ? ' · 🏮 Lantern Rush' : ''}</div>
  </div>
  <div class="hud-centre">
    <div class="remaining-counter ${remaining === 0 ? 'remaining-done' : ''}">
      <span class="remaining-number">${remaining}</span>
      <span class="remaining-word">${remaining === 1 ? 'to find' : 'to find'}</span>
    </div>
    <div class="progress-pips">${progressPips(game)}</div>
  </div>
  <div class="hud-right">
    <div class="hud-stats">
      <span class="stat score-stat" title="Score">★ ${game.score.toLocaleString()}</span>
      <span class="stat streak-stat ${game.streak >= 2 ? 'streak-hot' : ''}" title="Streak">🔥 ×${game.streak}</span>
      ${heartRow(game.hearts)}
      <span class="stat clock-stat ${urgent ? 'clock-urgent' : ''}" title="Time left">⏱ ${formatClock(game.secondsLeft)}</span>
    </div>
    <div class="timer-track"><div class="timer-fill ${urgent ? 'timer-urgent' : ''}"
      style="width:${Math.round(timeFraction * 100)}%"></div></div>
  </div>`;
}

function foundMarkersSvg(game) {
  const rings = game.differences.filter((d) => game.found.has(d.id)).map((d) => `
    <g class="found-marker">
      <circle cx="${d.x}" cy="${d.y}" r="${Math.max(30, d.r * 0.82)}" class="found-ring"/>
      <circle cx="${d.x}" cy="${d.y}" r="${Math.max(30, d.r * 0.82) + 7}" class="found-ring-outer"/>
      <g transform="translate(${d.x + Math.max(30, d.r * 0.82) * 0.72} ${d.y - Math.max(30, d.r * 0.82) * 0.72})">
        <circle r="15" class="found-check-disc"/>
        <path d="M-7 0 l5 6 l9 -11" class="found-check-mark"/>
      </g>
    </g>`).join('');
  return `<svg class="marker-overlay" viewBox="0 0 640 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${rings}</svg>`;
}

/** Both panels: identical drawing, right one carries the active mutations. */
export function renderPanels(game) {
  const mutatedIds = new Set(game.differences.map((d) => d.id));
  const leftArt = game.scene.render('left', new Set());
  const rightArt = game.scene.render('right', mutatedIds);
  const markers = foundMarkersSvg(game);
  return `
  <figure class="panel" data-panel="left" tabindex="0"
      aria-label="Original picture. Click where it differs from the other panel.">
    <figcaption class="panel-label">Original</figcaption>
    <div class="panel-art">${leftArt}${markers}</div>
  </figure>
  <figure class="panel" data-panel="right" tabindex="0"
      aria-label="Changed picture. Click each difference you spot.">
    <figcaption class="panel-label panel-label-changed">Spot the changes</figcaption>
    <div class="panel-art">${rightArt}${markers}</div>
  </figure>`;
}

export function renderToolbar(game, soundOn, ambientOn) {
  return `
  <button class="tool-button hint-button" data-action="hint" ${game.hintsLeft <= 0 ? 'disabled' : ''}>
    🏮 Hint <span class="tool-count">×${game.hintsLeft}</span></button>
  <button class="tool-button" data-action="pause">❚❚ Pause</button>
  <button class="tool-button" data-action="map">✦ Map</button>
  <button class="tool-button" data-action="sound">${soundOn ? '♪ Sound' : '♪ Muted'}</button>
  <button class="tool-button" data-action="ambient">${ambientOn ? '♫ Pad on' : '♫ Pad'}</button>
  <span class="toolbar-tip">Hover for the 2× lens · arrows + Enter work too · H = hint</span>`;
}

function starRow(count, sizeClass = '') {
  return `<span class="stars ${sizeClass}" aria-label="${count} of 3 stars">${
    [1, 2, 3].map((i) => `<span class="star ${i <= count ? 'star-lit' : ''}">★</span>`).join('')
  }</span>`;
}

export function renderMap(progress, selectedDifficulty, daily) {
  const cards = SCENES.map((scene, index) => {
    const stars = progress.stars[`${scene.id}:${selectedDifficulty}`] ?? 0;
    const best = progress.bestScore[`${scene.id}:${selectedDifficulty}`];
    return `<button class="scene-card" data-action="play-scene" data-scene="${scene.id}"
        style="--accent:${scene.accent}" aria-label="Play ${scene.title}">
      <span class="scene-preview">${scene.render(`map-${scene.id}`, new Set())}</span>
      <span class="scene-card-body">
        <span class="scene-number">${index + 1}</span>
        <span class="scene-name">${scene.title}</span>
        <span class="scene-place">${scene.place} — ${scene.blurb}</span>
        <span class="scene-meta">${starRow(stars)}${best ? `<span class="scene-best">best ★ ${best.toLocaleString()}</span>` : '<span class="scene-best">not played yet</span>'}</span>
      </span>
    </button>`;
  }).join('');
  const difficultyButtons = Object.values(DIFFICULTIES).map((d) => `
    <button class="difficulty-button ${d.key === selectedDifficulty ? 'difficulty-selected' : ''}"
      data-action="difficulty" data-difficulty="${d.key}">
      ${d.name}<small>${d.count} differences · ${formatClock(d.seconds)}</small></button>`).join('');
  return `
  <div class="map-screen">
    <header class="map-header">
      <h1>🏮 Pippa's Night Market</h1>
      <p class="map-tagline">A lantern-lit spot-the-difference hunt across eight little places — 96 sneaky changes in all.
        Find every change before the lanterns burn down — three wrong guesses and the market closes.</p>
      <div class="map-total">★ ${totalStars(progress)} / ${SCENES.length * 9} stars collected &nbsp;·&nbsp; 🐈 ${totalCats(progress)} / ${SCENES.length} cats spotted</div>
    </header>
    <div class="difficulty-row" role="group" aria-label="Difficulty">${difficultyButtons}</div>
    <div class="scene-grid">${cards}</div>
    <div class="map-actions">
      <button class="big-button" data-action="daily">📅 Daily challenge${progress.dailyDone === daily.today ? ' ✓ done' : ''}<small>${daily.label}</small></button>
      <button class="big-button" data-action="endless">♾ Endless shuffle<small>scene after scene, rising difficulty</small></button>
      <button class="big-button" data-action="rush">🏮 Lantern Rush<small>12 changes · 90 seconds · double points · 1 hint</small></button>
      <button class="big-button" data-action="howto">❓ How to play<small>lens, hints, streaks &amp; stars</small></button>
    </div>
  </div>`;
}

export function renderHowTo() {
  return `<div class="overlay-card">
    <h2>How to play</h2>
    <ul class="howto-list">
      <li>🔍 Two pictures, a handful of sneaky changes. <b>Click a difference</b> on either panel to ring it in gold.</li>
      <li>🏮 The counter up top always shows <b>how many are left</b>. Clear them all before the timer bar empties.</li>
      <li>♥ A wrong click costs a heart and 5 seconds. Lose all three hearts and the market closes.</li>
      <li>🔥 Finds in a row build a <b>streak multiplier</b> up to ×3. A miss resets it.</li>
      <li>🏮 Stuck? A <b>hint lantern</b> glows around one unfound change — 3 per scene, −150 points each.</li>
      <li>🖱 Hover to raise the <b>2× magnifying lens</b>. Keyboard: arrows/WASD move the reticle, Enter marks, H hints, P pauses.</li>
      <li>★ Finish for one star, keep your hearts and your time for three.</li>
      <li>🏮 <b>Lantern Rush</b>: a random scene at Eagle difficulty, 90 seconds, double points, one hint.</li>
      <li>🐈 Every scene hides a cat whose tail droops. Spot all eight to complete the cat collection.</li>
    </ul>
    <button class="big-button" data-action="close-overlay">Back to the market</button>
  </div>`;
}

export function renderPause(game) {
  return `<div class="overlay-card">
    <h2>⏸ Lanterns dimmed</h2>
    <p>${game.scene.title} · ${remainingCount(game)} still hiding · ${formatClock(game.secondsLeft)} left</p>
    <div class="overlay-actions">
      <button class="big-button" data-action="resume">▶ Keep hunting</button>
      <button class="big-button" data-action="restart">↻ Restart scene</button>
      <button class="big-button" data-action="map">🗺 Back to map</button>
    </div>
  </div>`;
}

function confettiLanterns() {
  const colours = ['#ff6b81', '#ffd76a', '#3fbfae', '#ff9d5c', '#c39bff'];
  let out = '';
  for (let i = 0; i < 26; i++) {
    const left = (i * 37) % 100, delay = (i % 9) * 0.28, size = 13 + (i % 4) * 6;
    out += `<span class="confetti-lantern" style="left:${left}%;animation-delay:${delay}s;
      width:${size}px;height:${size * 1.25}px;background:${colours[i % colours.length]}"></span>`;
  }
  return `<div class="confetti-field" aria-hidden="true">${out}</div>`;
}

export function renderComplete(game) {
  const stars = starRating(game);
  return `${confettiLanterns()}<div class="overlay-card celebration-card">
    <h2>🎉 Every difference found!</h2>
    ${starRow(stars, 'stars-big')}
    <p class="celebration-scene">${game.scene.title} · ${DIFFICULTIES[game.difficulty].name}</p>
    <dl class="score-breakdown">
      <div><dt>Final score</dt><dd>★ ${game.score.toLocaleString()}</dd></div>
      <div><dt>Time to spare</dt><dd>${formatClock(game.secondsLeft)}</dd></div>
      <div><dt>Hearts kept</dt><dd>${'♥'.repeat(game.hearts)}${'♡'.repeat(MAX_HEARTS - game.hearts)}</dd></div>
      <div><dt>Best streak</dt><dd>🔥 ×${game.bestStreak}</dd></div>
    </dl>
    <div class="overlay-actions">
      <button class="big-button" data-action="next-scene">▶ Next scene</button>
      <button class="big-button" data-action="restart">↻ Play again</button>
      <button class="big-button" data-action="map">✦ Map</button>
    </div>
  </div>`;
}

export function renderGameOver(game) {
  const foundLabels = game.differences.filter((d) => game.found.has(d.id));
  const missedLabels = game.differences.filter((d) => !game.found.has(d.id));
  return `<div class="overlay-card">
    <h2>🌙 The market closes…</h2>
    <p>You found ${foundLabels.length} of ${game.differences.length} in ${game.scene.title}.</p>
    ${missedLabels.length ? `<p class="missed-title">Still hiding:</p>
      <ul class="missed-list">${missedLabels.map((d) => `<li>${d.label}</li>`).join('')}</ul>` : ''}
    <div class="overlay-actions">
      <button class="big-button" data-action="restart">↻ Try again</button>
      <button class="big-button" data-action="map">✦ Map</button>
    </div>
  </div>`;
}

/** Floating "+300" / label toast at a panel position (percent coordinates). */
export function spawnToast(panelElement, xPercent, yPercent, text, className = '') {
  const toast = document.createElement('div');
  toast.className = `find-toast ${className}`;
  toast.textContent = text;
  toast.style.left = `${xPercent}%`;
  toast.style.top = `${yPercent}%`;
  panelElement.appendChild(toast);
  setTimeout(() => toast.remove(), 1700);
}

export function spawnWrongRipple(panelElement, xPercent, yPercent) {
  const ripple = document.createElement('div');
  ripple.className = 'wrong-ripple';
  ripple.style.left = `${xPercent}%`;
  ripple.style.top = `${yPercent}%`;
  panelElement.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
}

/** Pulsing lantern glow around a hinted difference, on both panels. */
export function showHintGlow(stageElement, difference, persist = false) {
  stageElement.querySelectorAll('.panel').forEach((panel) => {
    const glow = document.createElement('div');
    glow.className = 'hint-glow';
    glow.style.left = `${(difference.x / 640) * 100}%`;
    glow.style.top = `${(difference.y / 560) * 100}%`;
    panel.appendChild(glow);
    if (persist) glow.style.animationIterationCount = 'infinite';
    else setTimeout(() => glow.remove(), 2600);
  });
}
