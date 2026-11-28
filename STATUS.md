# STATUS — turkey-run-game-01 (Gobble Run: The Great Turkey Escape)

- Slug: `turkey-run-game-01` — "Make the best turkey escape game", $250 total (20 paid places)
- Deadline: entries close 2026-11-29T02:00:00Z (29 Nov 09:00 WIB)
- Entrant: Dian, make.fun handle `cici-comel88`, GitHub `astutiseksi`
- Payout wallet: `8rBrw7DubMRt99DWqG2woYRkMVCfzkQupfZTRtWFHdUK` (in `.makefun/owner.json`)
- Target repo: https://github.com/astutiseksi/gobble-run-turkey-escape
- Status: **BUILT + PLAY-TESTED + CHECKED LOCALLY — NOT pushed, NOT bundled, NOT submitted.**
  Remaining steps belong to the top-level agent (below).
- Built: 2026-11-28 ~13:16–13:25 WIB by this builder subagent (Muse app,
  session b51fa113), from the kit `~/workspace/makefun/kits/turkey-run-game-01-kit`
  (all 24 kit files verified against the API manifest, bundle_sha256
  `3f826f97f7b7409fa9c8d419884ba199b52fb41f8e56356a54b61a870027fc7c`).
- **Tool gate checked FIRST:** this kit's `competition.yaml` has NO
  `requires_tool`, no Freebuff condition and no strict_transcripts flag —
  the exact opposite of make-minecraft-01. Its transcript clause accepts
  generic AI coding-agent transcripts. Building with Muse sessions is
  legitimate here.
- `vendor/makefun-game.ts` is the kit's own file, byte-identical (sha256
  `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`); every
  other file was written by the agent's own write/edit tools in this
  session — no starter or reference file was copied.

## What was built

**Gobble Run: The Great Turkey Escape**, an original 2D endless-runner:
you are the turkey, sprinting across a sunset farm at Thanksgiving. The
farmer chases from behind — he tires on a clean run (+7 px/s of gap) and
surges 115 px closer on every stumble; if the gap closes, you are caught.
Obstacles come in seeded patterns: lit ovens, fences and hay bales to
jump, and a carving knife dangling from the barn beam to duck under.
Corn cobs (ground trails, jump arcs, high lines) score 25 each and push
the farmer back. 3 lives; speed climbs from 330 to 660 px/s; reach
1,000 m for the ESCAPED ending (bonus 500 + 100 per spare life), lose by
capture or a third stumble. Title screen, HUD (score, corn, freedom
progress bar, heart lives, farmer-proximity meter), pause, both end
screens, restart. All art is drawn in canvas code, all sound is
synthesised WebAudio (gobbles included); no assets, no library, no
network. A run is generated from one seed, so the farm is the same fair
test for everyone.

## How to run

```sh
cd ~/workspace/makefun/entries/turkey-run-game-01
node serve.ts            # serves game/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/game, out/screenshots, out/dossier.json
```

Node 24.22.1 used here (requirement: Node 22.18+; the grader runs Node 22).

## Local check result

Kit `check --worktree`: **4 passed, 1 failed, 15 skipped, 5 at
submission** — the only failure is `transcripts_present` (the bundle
step below). `main.ts` runs twice byte-identically (dossier sha256
`6561ceff…`). Full record in `GRADE.md`.

## Files to push (exact list, relative paths)

Text files (push as text) — also in `~/workspace/makefun-submit/paths-turkey-20261128.manifest`:

1. `main.ts`
2. `serve.ts`
3. `README.md`
4. `LICENSE`
5. `GRADE.md`
6. `STATUS.md` (this file)
7. `.gitignore`
8. `.makefun/owner.json` — `{"wallet": "8rBrw7DubMRt99DWqG2woYRkMVCfzkQupfZTRtWFHdUK"}`
9. `shots.json`
10. `vendor/makefun-game.ts` (56,282 B — the kit's file, unchanged)
11. `game/index.html`
12. `game/src/config.js`
13. `game/src/random.js`
14. `game/src/input.js`
15. `game/src/audio.js`
16. `game/src/world.js`
17. `game/src/render.js`
18. `game/src/shots.js`
19. `game/src/main.js`

Binary files (screenshots — upload via browser, push_files is text-only):

20. `screenshots/1-cover.jpg` (71,389 B)
21. `screenshots/2-chase.jpg` (50,403 B)
22. `screenshots/3-oven.jpg` (47,899 B)
23. `screenshots/4-escaped.jpg` (50,169 B)

## What is missing to submit (top-level agent's steps — NOT done here)

1. **Browser:** create the public repo `astutiseksi/gobble-run-turkey-escape`
   (create_repository via the connector fails 403 — verified again today),
   select it in the Muse GitHub App installation, and set its About:
   description "make.fun bounty entry — Make the best turkey escape game
   (turkey-run-game-01)", website https://make.fun/bounty/turkey-run-game-01,
   topics makefun, ai-agents, bounties, games.
2. **Bundle (must run from the top-level agent, after this builder
   session has completed):** the bundle dry-run said so explicitly — a
   subagent's muse-usage row is written only once its run completes, and
   the starter session (agent_id 78ef1874) must be in the bundle as a
   `--session`, not a `--parent-session`. Recipe:
   - usage: SELECT the latest `agent.agent_message_token_usage` row for
     EACH of agent_id b51fa113-e31c-44c2-bd28-3c02a7834cc8 (builder) and
     78ef1874-9b02-48a5-ad92-0e980fc55acb (main) into
     `~/workspace/makefun-submit/makefun-usage-turkey.jsonl` (one JSON
     object per line, flight-file format incl. "model"; a starter file
     with only main's row is already there — add the builder's row).
   - run: `node <kit>/cli/makefun.mjs bundle --repo ~/workspace/makefun/entries/turkey-run-game-01
     --out ~/workspace/makefun-submit/bundles/bundle-turkey-run-game-01.tar.gz
     --session ~/agents/agent-b51fa113-e31c-44c2-bd28-3c02a7834cc8/sessions/b51fa113-e31c-44c2-bd28-3c02a7834cc8.jsonl
     --session ~/agents/agent-78ef1874-9b02-48a5-ad92-0e980fc55acb/sessions/78ef1874-9b02-48a5-ad92-0e980fc55acb.jsonl
     --no-discover --no-family --muse-usage ~/workspace/makefun-submit/makefun-usage-turkey.jsonl
     --prompt-file ~/workspace/makefun-submit/prompt-turkey.txt --prompt-origin handed-off
     --prompt-via "Dian's WhatsApp message to the main agent, relayed by hand-off to the builder"
     --harness muse-app --provider meta --model muse-spark-1.3 --effort default --mcp none`
   - then `check --worktree --transcripts <bundle>` from the entry dir —
     expect the transcript gate to pass (flight's identical shape passed
     14/0 with 99.2% reproduces).
3. **Push** the 19 text files with `~/workspace/makefun-submit/push_entry.py
   astutiseksi gobble-run-turkey-escape main ~/workspace/makefun/entries/turkey-run-game-01 <paths…>`
   (if the first push only creates the Initial commit, verify and re-run
   identically), then upload the 4 JPGs via browser; take the final HEAD sha.
4. **Submit** (Dian approved signing 2026-11-28 13:15 WIB):
   `node <kit>/cli/makefun.mjs submit --competition turkey-run-game-01
   --repo-url https://github.com/astutiseksi/gobble-run-turkey-escape
   --commit <HEAD sha> --title "Gobble Run: The Great Turkey Escape"
   --bundle ~/workspace/makefun-submit/bundles/bundle-turkey-run-game-01.tar.gz
   --keypair ~/.makefun/makefun-keypair.json` — before 2026-11-29T02:00:00Z.

## Honest limitations

- Balance was tuned by calculation and one short automated play-test,
  not by a human playing full 1,000 m runs; the farmer's recovery rate
  makes a clean run safe and a sloppy one tense, but a first-time player
  will likely lose a life in the opening patterns.
- The staged screenshot scenes pose real game states; the end screenshot
  shows the ESCAPED screen (the CAUGHT screen uses the same layout).
- Sound is WebAudio synthesis only; there is no music.
