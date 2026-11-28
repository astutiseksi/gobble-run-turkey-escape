# GRADE — turkey-run-game-01 (Gobble Run: The Great Turkey Escape)

No local grade exists for this competition: the kit's RULES.txt and the CLI
both state the server grades every entry. What was verified locally:

## Kit check (2026-11-28 ~13:21 WIB)

Command:
`node cli/makefun.mjs check --worktree`
(run from the entry dir against the turkey kit CLI.)

Result: **4 passed, 1 failed, 15 skipped, 5 checked at submission.**

- pass `competition_open` — between opening 2026-11-27T02:00:00Z and deadline 2026-11-29T02:00:00Z
- pass `snapshot` — within intake caps
- pass `license_osi` — LICENSE declares SPDX-License-Identifier: MIT
- pass `entrypoint` — main.ts at the root selects node22
- FAIL `transcripts_present` — expected at this stage: no transcripts were
  uploaded yet. The bundle must be made by the top-level agent after this
  builder session completes (see STATUS.md). The check's authorship note
  (0 of 1,030 counted lines, no transcripts given) is a consequence of the
  missing bundle, not of the files: all game source and main.ts were written
  with the agent's write/edit tools in this session, and main.ts, world.js
  and game/index.html were revised in later messages (thinking_revised).

## Kit verification

The kit was downloaded from https://make.fun/c/turkey-run-game-01/kit and
all 24 files verify against the API manifest (bundle_sha256
`3f826f97f7b7409fa9c8d419884ba199b52fb41f8e56356a54b61a870027fc7c`).
`competition.yaml` carries NO `requires_tool` and no Freebuff condition —
unlike make-minecraft-01 — and its transcript clause accepts "Claude Code,
Codex, Cursor or another agent harness" sessions. `vendor/makefun-game.ts`
is the kit's own file, byte-identical (sha256
`dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`).

## Hand-in run (main.ts)

- `MAKEFUN_OUTPUT_DIR=out node main.ts` twice: dossier.json byte-identical
  both runs (sha256 `6561ceff344e9ef165b1ca57ebd83cbec2e30875437604fe3897dbc75db16b8f`,
  338,261 bytes). Deterministic.

## Play-test (Brave + CDP, 1280×720, 2026-11-28 ~13:19 WIB)

- All four staged scenes render with no page exception:
  title (`?shot=title`), chase (`?shot=chase` — farmer at the turkey's tail,
  speech bubble, oven ahead), oven (`?shot=oven` — mid-leap over the lit
  oven, corn arc), end (`?shot=end` — ESCAPED screen with final stats).
- Live play smoke test: Enter starts a run; after ~3.5 s the HUD showed
  24 m, score 99, 3 corn grabbed and one life lost to a stumble (the
  invulnerability blink visible on the turkey) — physics, collisions,
  corn pickup, the farmer-gap meter and the hanging carving knife all
  behave as designed. The only console noise was two favicon 404s,
  since fixed with a `data:` icon link.
- Screenshots (real renders, JPEG, all under the 256 KiB cap):
  1-cover.jpg 71,389 B · 2-chase.jpg 50,403 B · 3-oven.jpg 47,899 B ·
  4-escaped.jpg 50,169 B.
