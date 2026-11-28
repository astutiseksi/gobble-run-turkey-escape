# gobble-run-turkey-escape

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/astutiseksi/gobble-run-turkey-escape/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/astutiseksi/gobble-run-turkey-escape/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

**Gobble Run: The Great Turkey Escape.** Thanksgiving is coming, the farmer has a fork, and you are the turkey. Sprint 1,000 metres of sunset farm — leaping lit ovens, fences and hay bales, ducking under a carving knife dangling from the barn beam — while the farmer pounds along behind you. Every stumble costs a life and lets him surge closer; every ear of corn you grab buys back a little daylight. Reach the pines and you are free and unbuttered. Get caught, or stumble three times, and dinner is served.

Repository: https://github.com/astutiseksi/gobble-run-turkey-escape

## Run it

```sh
node serve.ts
# open http://localhost:8080 — no build step, no network, just static files under game/
```

Controls: SPACE / ↑ / W or tap the top half of the screen to jump (release early for a short hop), ↓ / S or tap the bottom half to duck and dive, ENTER to start, P to pause, R to restart, M to mute. Or hand it in exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/game, out/screenshots and out/dossier.json
```

Everything is drawn and sounded in code — canvas art, WebAudio synth gobbles — with no assets, no library and no network request. A run is generated from a single seed, so the farm is the same fair test for every player.
