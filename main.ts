// Word Tide — the hand-in program (Node 22, standard library only).
//
// The game itself is the static page in game/ (open game/index.html in a
// browser and play). This program delivers it the way the bounty asks:
// it empties the output directory's contents, copies game/ and
// screenshots/ into it, and writes dossier.json there with buildDossier
// from the vendored house library, which the gate rebuilds and compares
// byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps for this bounty: the dossier text, the screenshots and
// the game tree all have to fit inside them or the entry is refused.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Empty a directory's contents without removing the directory itself —
 *  the grader mounts /output and expects the directory to stay. */
function emptyContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

/** Count the plain files under a directory, at any depth. */
function countFiles(dir: string): number {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) n += countFiles(join(dir, entry.name));
    else if (entry.isFile()) n += 1;
  }
  return n;
}

function handIn(): void {
  emptyContents(out);
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const gameFiles = countFiles(join(out, 'game'));
  const shotsDir = join(out, 'screenshots');
  const shots = existsSync(shotsDir) ? readdirSync(shotsDir).length : 0;
  console.log(`word-tide: handed in game/ (${gameFiles} files) and ${shots} screenshot(s); dossier.json is ${dossier.length} bytes.`);
}

try {
  handIn();
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`word-tide: the dossier house refuses this entry: ${err.message}`);
  } else {
    console.error(`word-tide: hand-in failed: ${err instanceof Error ? err.message : String(err)}`);
  }
  process.exitCode = 1;
}
