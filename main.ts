// Gobble Run: The Great Turkey Escape — a turkey-run-game-01 entry
// (Node 22, standard library only). The game itself is this folder's
// game/ directory: plain static files a desktop browser loads offline
// (an index.html and its ES modules — no library, no network). This
// program is the hand-in: it copies game/ and screenshots/ to /output
// and writes /output/dossier.json, the summary the judge reads, using
// the vendored make.fun library.
//
// Serve the game locally with `node serve.ts`, then open
// http://localhost:8080. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Refuse early, before writing a byte, when the tree cannot pass the
// dossier gate anyway: the game must exist, and the screenshots folder
// must hold the 3 or 4 real renders the competition asks for.
const shotDir = join(here, 'screenshots');
const shotNames = existsSync(shotDir)
  ? readdirSync(shotDir).filter((name) => /\.(png|jpe?g)$/i.test(name))
  : [];
if (!existsSync(join(here, 'game', 'index.html'))) throw new Error('game/index.html is missing');
if (shotNames.length < 3 || shotNames.length > 4) {
  throw new Error(`screenshots/ must hold 3 or 4 images, found ${shotNames.length}`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps, mirrored so a tree the scorer would refuse
// fails here instead: at most 4 screenshots of 256 KiB each, at most
// 993 game files or 48 MiB of game in total, no game path over 1000
// bytes. Only text_max_bytes shapes the dossier's bytes.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
