# pippas-night-market

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/CherlyLucy/pippas-night-market/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/CherlyLucy/pippas-night-market/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Pippa's Night Market** — a lantern-lit spot-the-difference hunt across six
hand-drawn places: a night market street, a corner bakery, a glass greenhouse,
a quiet bookshop, a harbour at dawn, and a little train station. Every scene
is illustrated in code as layered SVG (stalls, string lights, shelves of
bread, butterflies, fishing boats, a waiting train — and a cat in every
scene), and the changed panel is the *same drawing* with a handful of small
mutations applied, so the pair is always near-identical except where it
shouldn't be.

- **Campaign map** — 6 scenes × 3 difficulties (7 / 10 / 12 differences,
  rising subtlety), star ratings and best scores saved locally, plus a daily
  challenge and an endless shuffle mode.
- **Real pressure** — countdown timer bar that turns red under 30 seconds,
  three hearts for wrong clicks (−5s each), streak combo multiplier up to ×3.
- **Tools of the hunt** — a 2× magnifying lens that follows your pointer,
  three hint lanterns per scene that glow around a hidden change, a big
  "N to find" counter with progress pips, and a found-labels strip.
- **Feel** — golden rings with check badges on both panels, wrong-click
  ripples, a lantern-confetti celebration with score breakdown, pause,
  full keyboard play (arrows/WASD + Enter, H for hint, P to pause), and
  synthesized WebAudio chimes, thuds, fanfares and an ambient pad.
- **Zero assets, zero network** — plain HTML/CSS/ES modules; scenes, sounds
  and icons are all generated in code. Works offline from a file server.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Node 22+, nothing to install. `node main.ts` copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes the
`dossier.json` summary.

## Layout

- `game/index.html` — page shell and all styling
- `game/src/scenes-market.js`, `scenes-interior.js`, `scenes-nature.js` —
  the six illustrated scenes (one drawing function each)
- `game/src/art-primitives.js` — shared lanterns, jars, cats, books, boats…
- `game/src/differences.js` — the 72 hand-placed differences and campaign data
- `game/src/engine.js` — pure game state: timer, hearts, streaks, stars
- `game/src/ui.js`, `lens.js`, `audio.js`, `main.js` — HUD/screens, the
  magnifying lens, synthesized sound, boot + input

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
