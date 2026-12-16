// main.js — boot and input for Pippa's Night Market: wires the engine, UI,
// lens and audio together, runs the clock, handles mouse + keyboard play,
// the campaign map, daily/endless modes, and ?shot= screenshot staging.

import { SCENES, DIFFICULTIES, sceneById } from './differences.js';
import {
  createGame, startScene, markAt, useHint, tickClock, remainingCount,
  dailyPick, nextSceneId, loadProgress, recordResult, saveProgress,
} from './engine.js';
import {
  $, renderHud, renderPanels, renderToolbar, renderMap, renderHowTo,
  renderPause, renderComplete, renderGameOver, spawnToast, spawnWrongRipple,
  showHintGlow,
} from './ui.js';
import { createLens } from './lens.js';
import {
  playFindChime, playWrongThud, playHintShimmer, playWinFanfare,
  playGameOver, playButtonTick, toggleAmbientPad, setSoundEnabled,
} from './audio.js';

const hudElement = $('#hud');
const stageElement = $('#stage');
const toolbarElement = $('#toolbar');
const stripElement = $('#found-strip');
const overlayElement = $('#overlay');
const lens = createLens(stageElement);

const game = createGame();
let progress = loadProgress(window.localStorage);
let selectedDifficulty = 'normal';
let soundOn = true;
let ambientOn = false;
let overlayKind = 'map'; // map | howto | pause | complete | gameover | null
let shotMode = false;

const reticle = { panel: 'right', x: 320, y: 280, visible: false };
let reticleElement = null;

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function dailyInfo() {
  const pick = dailyPick(todayString());
  const scene = sceneById(pick.sceneId);
  return { ...pick, today: todayString(), label: `${scene.title} · ${DIFFICULTIES[pick.difficulty].name}` };
}

/* ------------------------------- Rendering -------------------------------- */

function renderFoundStrip() {
  const chips = game.differences.map((d) => game.found.has(d.id)
    ? `<span class="found-chip">✓ ${d.label}</span>`
    : `<span class="found-chip found-chip-hidden">? still hiding</span>`).join('');
  stripElement.innerHTML =
    `<span class="strip-title">Found ${game.found.size}/${game.differences.length}</span>${chips}`;
}

function renderGame() {
  hudElement.innerHTML = renderHud(game);
  stageElement.innerHTML = renderPanels(game);
  stageElement.appendChild(lens.element);
  reticleElement = document.createElement('div');
  reticleElement.className = 'keyboard-reticle';
  stageElement.appendChild(reticleElement);
  positionReticle();
  toolbarElement.innerHTML = renderToolbar(game, soundOn, ambientOn);
  renderFoundStrip();
  bindPanels();
}

function refreshHudOnly() {
  hudElement.innerHTML = renderHud(game);
  toolbarElement.innerHTML = renderToolbar(game, soundOn, ambientOn);
  renderFoundStrip();
}

function showOverlay(kind) {
  overlayKind = kind;
  if (!kind) {
    overlayElement.className = '';
    overlayElement.innerHTML = '';
    return;
  }
  overlayElement.className = 'overlay-open';
  if (kind === 'map') {
    overlayElement.innerHTML = renderMap(progress, selectedDifficulty, dailyInfo());
  } else {
    const card = kind === 'howto' ? renderHowTo()
      : kind === 'pause' ? renderPause(game)
      : kind === 'complete' ? renderComplete(game)
      : renderGameOver(game);
    overlayElement.innerHTML = `<div class="overlay-centre">${card}</div>`;
  }
  overlayElement.scrollTop = 0;
}

function beginScene(sceneId, difficulty, mode = 'campaign') {
  startScene(game, sceneId, difficulty, mode);
  reticle.visible = false;
  lens.hide();
  showOverlay(null);
  renderGame();
}

function finishRound() {
  progress = recordResult(progress, game, todayString());
  saveProgress(window.localStorage, progress);
  if (game.screen === 'complete') {
    playWinFanfare();
    showOverlay('complete');
  } else if (game.screen === 'gameover') {
    playGameOver();
    showOverlay('gameover');
  }
}

/* --------------------------------- Input ---------------------------------- */

function panelSceneCoords(panel, event) {
  const rect = panel.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 640,
    y: ((event.clientY - rect.top) / rect.height) * 560,
    xPercent: ((event.clientX - rect.left) / rect.width) * 100,
    yPercent: ((event.clientY - rect.top) / rect.height) * 100,
    localX: event.clientX - rect.left,
    localY: event.clientY - rect.top,
    rect,
  };
}

function handleMark(panel, sceneX, sceneY, xPercent, yPercent) {
  const result = markAt(game, sceneX, sceneY);
  if (result.kind === 'found') {
    playFindChime(game.streak);
    renderGame();
    const freshPanel = stageElement.querySelector(`[data-panel="${panel.dataset.panel}"]`);
    spawnToast(freshPanel, xPercent, yPercent,
      `+${result.points}${result.multiplier > 1 ? ` · streak ×${result.multiplier}` : ''}`);
    spawnToast(freshPanel, xPercent, Math.min(94, yPercent + 11), result.difference.label, 'toast-label');
    lens.refresh();
    if (game.screen === 'complete') setTimeout(finishRound, 650);
  } else if (result.kind === 'wrong') {
    playWrongThud();
    spawnWrongRipple(panel, xPercent, yPercent);
    refreshHudOnly();
    if (game.screen === 'gameover') setTimeout(finishRound, 550);
  }
  return result;
}

function bindPanels() {
  stageElement.querySelectorAll('.panel').forEach((panel) => {
    panel.addEventListener('click', (event) => {
      if (overlayKind || shotMode) return;
      const c = panelSceneCoords(panel, event);
      handleMark(panel, c.x, c.y, c.xPercent, c.yPercent);
    });
    panel.addEventListener('pointermove', (event) => {
      if (overlayKind || game.screen !== 'playing') return;
      const c = panelSceneCoords(panel, event);
      const stageRect = stageElement.getBoundingClientRect();
      lens.showAt(panel, event.clientX - stageRect.left, event.clientY - stageRect.top,
        c.localX, c.localY);
    });
    panel.addEventListener('pointerleave', () => lens.hide());
  });
}

function positionReticle() {
  if (!reticleElement) return;
  const panel = stageElement.querySelector(`[data-panel="${reticle.panel}"]`);
  if (!panel || !reticle.visible) { reticleElement.style.display = 'none'; return; }
  const panelRect = panel.getBoundingClientRect();
  const stageRect = stageElement.getBoundingClientRect();
  reticleElement.style.display = 'block';
  reticleElement.style.left = `${panelRect.left - stageRect.left + (reticle.x / 640) * panelRect.width}px`;
  reticleElement.style.top = `${panelRect.top - stageRect.top + (reticle.y / 560) * panelRect.height}px`;
}

function requestHint() {
  const hinted = useHint(game);
  if (!hinted) return;
  playHintShimmer();
  refreshHudOnly();
  showHintGlow(stageElement, hinted);
}

function togglePause() {
  if (game.screen === 'playing' && !overlayKind) {
    game.screen = 'paused';
    showOverlay('pause');
  } else if (game.screen === 'paused') {
    game.screen = 'playing';
    showOverlay(null);
    renderGame();
  }
}

document.addEventListener('keydown', (event) => {
  if (shotMode) return;
  const key = event.key.toLowerCase();
  if (key === 'p' || key === 'escape') { togglePause(); return; }
  if (overlayKind || game.screen !== 'playing') return;
  const step = event.shiftKey ? 52 : 19;
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0], arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step], arrowdown: [0, step], s: [0, step],
  };
  if (moves[key]) {
    event.preventDefault();
    reticle.visible = true;
    reticle.x = Math.min(632, Math.max(8, reticle.x + moves[key][0]));
    reticle.y = Math.min(552, Math.max(8, reticle.y + moves[key][1]));
    positionReticle();
  } else if (key === 'tab') {
    event.preventDefault();
    reticle.panel = reticle.panel === 'left' ? 'right' : 'left';
    reticle.visible = true;
    positionReticle();
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    const panel = stageElement.querySelector(`[data-panel="${reticle.panel}"]`);
    handleMark(panel, reticle.x, reticle.y, (reticle.x / 640) * 100, (reticle.y / 560) * 100);
    positionReticle();
  } else if (key === 'h') {
    requestHint();
  }
});

/* ------------------------------ Button actions ----------------------------- */

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  playButtonTick();
  switch (action) {
    case 'play-scene':
      beginScene(button.dataset.scene, selectedDifficulty);
      break;
    case 'difficulty':
      selectedDifficulty = button.dataset.difficulty;
      showOverlay('map');
      break;
    case 'daily': {
      const daily = dailyInfo();
      beginScene(daily.sceneId, daily.difficulty, 'daily');
      break;
    }
    case 'endless': {
      game.endlessRound = 0;
      const scene = SCENES[Math.floor(Math.random() * SCENES.length)];
      beginScene(scene.id, 'easy', 'endless');
      break;
    }
    case 'rush': {
      const scene = SCENES[Math.floor(Math.random() * SCENES.length)];
      beginScene(scene.id, 'hard', 'rush');
      break;
    }
    case 'howto': showOverlay('howto'); break;
    case 'close-overlay': showOverlay(game.screen === 'playing' ? null : 'map'); break;
    case 'hint': requestHint(); break;
    case 'pause': togglePause(); break;
    case 'resume': togglePause(); break;
    case 'restart': beginScene(game.scene.id, game.difficulty, game.mode); break;
    case 'map':
      game.screen = 'map';
      showOverlay('map');
      break;
    case 'next-scene': {
      if (game.mode === 'endless') {
        game.endlessRound += 1;
        const keys = Object.keys(DIFFICULTIES);
        const difficulty = keys[Math.min(game.endlessRound, keys.length - 1)];
        const scene = SCENES[Math.floor(Math.random() * SCENES.length)];
        beginScene(scene.id, difficulty, 'endless');
      } else {
        beginScene(nextSceneId(game.scene.id), game.difficulty, game.mode);
      }
      break;
    }
    case 'sound':
      soundOn = setSoundEnabled(!soundOn);
      if (!soundOn) ambientOn = false;
      refreshHudOnly();
      break;
    case 'ambient':
      ambientOn = toggleAmbientPad();
      refreshHudOnly();
      break;
    default: break;
  }
});

/* --------------------------------- Clock ----------------------------------- */

let lastFrame = performance.now();
let lastWholeSecond = -1;
function clockLoop(now) {
  const delta = Math.min(0.25, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!shotMode && game.screen === 'playing' && !overlayKind) {
    const expired = tickClock(game, delta);
    const whole = Math.ceil(game.secondsLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      hudElement.innerHTML = renderHud(game);
    }
    if (expired) finishRound();
  }
  requestAnimationFrame(clockLoop);
}
requestAnimationFrame(clockLoop);
window.addEventListener('resize', positionReticle);

/* --------------------------- Screenshot staging ---------------------------- */
// ?shot=play&scene=market&difficulty=normal&found=4&lens=1  — mid-game cover
// ?shot=map                                                  — campaign map
// ?shot=complete&scene=harbour                               — celebration
function stageScreenshot(params) {
  shotMode = true;
  const shot = params.get('shot');
  const sceneId = params.get('scene') ?? 'market';
  const difficulty = params.get('difficulty') ?? 'normal';
  if (shot === 'map') {
    progress = {
      stars: { 'market:normal': 3, 'bakery:normal': 2, 'greenhouse:normal': 3, 'bookshop:normal': 1, 'harbour:normal': 2, 'festival:normal': 3 },
      bestScore: { 'market:normal': 2140, 'bakery:normal': 1610, 'greenhouse:normal': 1985, 'bookshop:normal': 1240, 'harbour:normal': 1730, 'festival:normal': 2215 },
      dailyDone: null,
      catsFound: ['market', 'greenhouse', 'harbour', 'festival'],
    };
    startScene(game, 'market', 'normal');
    renderGame();
    showOverlay('map');
    return;
  }
  startScene(game, sceneId, difficulty, params.get('mode') ?? 'campaign');
  const foundCount = Number(params.get('found') ?? (shot === 'complete' ? game.differences.length : 4));
  game.differences.slice(0, foundCount).forEach((d) => game.found.add(d.id));
  game.score = Number(params.get('score') ?? 1250);
  game.streak = Number(params.get('streak') ?? 3);
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.hearts = Number(params.get('hearts') ?? 3);
  game.hintsLeft = Number(params.get('hints') ?? 2);
  game.secondsLeft = Number(params.get('time') ?? 96);
  if (shot === 'complete') {
    game.screen = 'complete';
    game.score = Number(params.get('score') ?? 2480);
    game.secondsLeft = Number(params.get('time') ?? 74);
  }
  renderGame();
  if (shot === 'complete') { showOverlay('complete'); return; }
  showOverlay(null);
  if (params.get('lens') === '1') {
    // Park the lens over a busy, still-unfound spot on the right panel.
    const [lensX, lensY] = (params.get('lensAt') ?? '').split(',').map(Number);
    const fallback = game.differences[Math.min(foundCount + 1, game.differences.length - 1)];
    const target = Number.isFinite(lensX) && Number.isFinite(lensY) ? { x: lensX, y: lensY } : fallback;
    requestAnimationFrame(() => {
      const panel = stageElement.querySelector('[data-panel="right"]');
      const panelRect = panel.getBoundingClientRect();
      const stageRect = stageElement.getBoundingClientRect();
      const localX = (target.x / 640) * panelRect.width;
      const localY = (target.y / 560) * panelRect.height;
      lens.showAt(panel, panelRect.left - stageRect.left + localX,
        panelRect.top - stageRect.top + localY, localX, localY);
    });
  }
  if (params.get('hint') === '1') {
    const target = game.differences[Math.min(foundCount, game.differences.length - 1)];
    showHintGlow(stageElement, target, true);
  }
}

const params = new URLSearchParams(window.location.search);
if (params.has('shot')) {
  stageScreenshot(params);
} else {
  startScene(game, 'market', 'normal');
  renderGame();
  showOverlay('map');
}
