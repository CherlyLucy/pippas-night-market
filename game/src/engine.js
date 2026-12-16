// engine.js — pure game state for Pippa's Night Market: rounds, timer,
// hearts, streak scoring, hints and star ratings. No DOM in here, so the
// logic test can import it directly under Node.

import { SCENES, DIFFICULTIES, sceneById, activeDifferences } from './differences.js';

export const MAX_HEARTS = 3;
export const HINTS_PER_SCENE = 3;
export const HINT_SCORE_COST = 150;
export const WRONG_TIME_PENALTY = 5;
export const RUSH_SECONDS = 90;
export const RUSH_HINTS = 1;

export function createGame() {
  return {
    screen: 'map', // map | playing | paused | complete | gameover
    scene: SCENES[0],
    difficulty: 'normal',
    differences: [],
    found: new Set(),
    hearts: MAX_HEARTS,
    hintsLeft: HINTS_PER_SCENE,
    score: 0,
    streak: 0,
    bestStreak: 0,
    secondsLeft: 0,
    secondsTotal: 0,
    elapsed: 0,
    lastHintId: null,
    mode: 'campaign', // campaign | daily | endless | rush
    endlessRound: 0,
  };
}

export function startScene(game, sceneId, difficultyKey = game.difficulty, mode = 'campaign') {
  game.scene = sceneById(sceneId);
  game.difficulty = difficultyKey;
  game.mode = mode;
  game.differences = activeDifferences(game.scene, difficultyKey);
  game.found = new Set();
  game.hearts = MAX_HEARTS;
  game.hintsLeft = mode === 'rush' ? RUSH_HINTS : HINTS_PER_SCENE;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.secondsTotal = mode === 'rush' ? RUSH_SECONDS : DIFFICULTIES[difficultyKey].seconds;
  game.secondsLeft = game.secondsTotal;
  game.elapsed = 0;
  game.lastHintId = null;
  game.screen = 'playing';
  return game;
}

export function remainingCount(game) {
  return game.differences.length - game.found.size;
}

/** Nearest unfound difference within its radius of (x, y), or null. */
export function differenceAt(game, x, y) {
  let best = null, bestDistance = Infinity;
  for (const d of game.differences) {
    if (game.found.has(d.id)) continue;
    const distance = Math.hypot(d.x - x, d.y - y);
    if (distance <= d.r && distance < bestDistance) { best = d; bestDistance = distance; }
  }
  return best;
}

/**
 * Register a mark attempt at scene coordinates.
 * Returns { kind: 'found'|'wrong'|'already'|'ignored', difference?, points? }.
 */
export function markAt(game, x, y) {
  if (game.screen !== 'playing') return { kind: 'ignored' };
  const hit = differenceAt(game, x, y);
  if (!hit) {
    // Clicking an already-found ring is forgiven, not punished.
    const already = game.differences.find(
      (d) => game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
    if (already) return { kind: 'already', difference: already };
    game.hearts -= 1;
    game.streak = 0;
    game.secondsLeft = Math.max(0, game.secondsLeft - WRONG_TIME_PENALTY);
    if (game.hearts <= 0 || game.secondsLeft <= 0) game.screen = 'gameover';
    return { kind: 'wrong' };
  }
  game.found.add(hit.id);
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const base = DIFFICULTIES[game.difficulty].scorePerFind * (game.mode === 'rush' ? 2 : 1);
  const multiplier = 1 + Math.min(game.streak - 1, 4) * 0.5; // up to x3 combo
  const points = Math.round(base * multiplier);
  game.score += points;
  if (remainingCount(game) === 0) {
    game.score += Math.round(game.secondsLeft) * 5 + game.hearts * 100;
    game.screen = 'complete';
  }
  return { kind: 'found', difference: hit, points, multiplier };
}

/** Spend a hint: returns a random unfound difference (seeded rng optional). */
export function useHint(game, rng = Math.random) {
  if (game.screen !== 'playing' || game.hintsLeft <= 0) return null;
  const unfound = game.differences.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return null;
  const pick = unfound[Math.floor(rng() * unfound.length)];
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_SCORE_COST);
  game.lastHintId = pick.id;
  return pick;
}

/** Advance the clock; returns true when time runs out this tick. */
export function tickClock(game, deltaSeconds) {
  if (game.screen !== 'playing') return false;
  game.elapsed += deltaSeconds;
  game.secondsLeft = Math.max(0, game.secondsLeft - deltaSeconds);
  if (game.secondsLeft <= 0) { game.screen = 'gameover'; return true; }
  return false;
}

/** 1-3 stars: finishing earns one; hearts and speed earn the rest. */
export function starRating(game) {
  if (game.screen !== 'complete') return 0;
  let stars = 1;
  if (game.hearts >= 2) stars += 1;
  if (game.hearts === MAX_HEARTS && game.secondsLeft > game.secondsTotal * 0.3) stars += 1;
  return stars;
}

export function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** Deterministic scene+difficulty for a date string (daily challenge). */
export function dailyPick(dateString) {
  let hash = 0;
  for (const ch of dateString) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const keys = Object.keys(DIFFICULTIES);
  return {
    sceneId: SCENES[hash % SCENES.length].id,
    difficulty: keys[Math.floor(hash / SCENES.length) % keys.length],
  };
}

export function nextSceneId(sceneId) {
  const index = SCENES.findIndex((s) => s.id === sceneId);
  return SCENES[(index + 1) % SCENES.length].id;
}

/* ------------------------- localStorage progress -------------------------- */

const PROGRESS_KEY = 'pippas-night-market-progress-v1';

export function loadProgress(storage) {
  try {
    const raw = storage?.getItem(PROGRESS_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* private mode etc. — progress is a nicety */ }
  return { stars: {}, bestScore: {}, dailyDone: null, catsFound: [] };
}

export function recordResult(progress, game, todayString) {
  const key = `${game.scene.id}:${game.difficulty}`;
  progress.stars[key] = Math.max(progress.stars[key] ?? 0, starRating(game));
  progress.bestScore[key] = Math.max(progress.bestScore[key] ?? 0, game.score);
  if (game.mode === 'daily' && game.screen === 'complete') progress.dailyDone = todayString;
  // Cat collection: spotting a scene's cat difference banks that cat for good.
  progress.catsFound ??= [];
  const cat = game.differences.find((d) => d.id.endsWith('-cat'));
  if (cat && game.found.has(cat.id) && !progress.catsFound.includes(game.scene.id)) {
    progress.catsFound.push(game.scene.id);
  }
  return progress;
}

export function saveProgress(storage, progress) {
  try { storage?.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch { /* ignore */ }
}

export function totalStars(progress) {
  return Object.values(progress.stars).reduce((sum, n) => sum + n, 0);
}

export function totalCats(progress) {
  return (progress.catsFound ?? []).length;
}
