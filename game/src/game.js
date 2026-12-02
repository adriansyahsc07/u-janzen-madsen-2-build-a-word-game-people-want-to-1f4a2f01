// Word Tide — the rules of one round, with no page code in it.
//
// One round lasts ROUND_SECONDS. The player builds words on a tray from
// the nine beach tiles; a submitted word scores its length squared
// times ten, and quick follow-up words grow a combo that adds a bonus.
// Accepted words wash their tiles away and the tide refills the beach
// (see letters.js). Everything the page shows is read from this state.

import { WORD_SET } from './words.js';
import { freshBeach, refillBeach } from './letters.js';

export const ROUND_SECONDS = 90;
export const COMBO_WINDOW_MS = 6000;
export const MAX_COMBO = 6;

export function scoreFor(word, combo) {
  const base = word.length * word.length * 10;
  const bonus = (combo - 1) * 25;
  return { base, bonus, total: base + bonus };
}

export function createGame(rng) {
  return {
    rng,
    phase: 'howto', // 'howto' | 'playing' | 'over'
    beach: freshBeach(rng), // 9 letters
    tray: [], // tile indexes, in the order the player picked them
    score: 0,
    combo: 0,
    lastAcceptMs: null, // round-clock time of the last accepted word
    elapsedMs: 0,
    found: [], // { word, points }
    feedback: { kind: 'info', text: 'Pick letters to spell a word, then press Enter.' },
    shakeTray: false, // the page animates the tray when this flips true
  };
}

export function timeLeft(game) {
  return Math.max(0, ROUND_SECONDS - Math.floor(game.elapsedMs / 1000));
}

export function trayWord(game) {
  return game.tray.map((i) => game.beach[i]).join('');
}

export function startRound(game) {
  const fresh = createGame(game.rng);
  Object.assign(game, fresh, { phase: 'playing' });
  game.feedback = { kind: 'info', text: 'The tide is in — spell a word!' };
  return game;
}

/** Advance the round clock; ends the round when the tide clock runs out. */
export function tick(game, nowMs) {
  if (game.phase !== 'playing') return game;
  game.elapsedMs = nowMs;
  if (game.elapsedMs >= ROUND_SECONDS * 1000) {
    game.elapsedMs = ROUND_SECONDS * 1000;
    game.phase = 'over';
    game.feedback = { kind: 'info', text: "Time's up — the tide has gone out." };
  }
  return game;
}

export function pickTile(game, index) {
  if (game.phase !== 'playing') return game;
  if (index < 0 || index >= game.beach.length) return game;
  if (game.tray.includes(index)) return game;
  game.tray.push(index);
  return game;
}

export function unpickTile(game, index) {
  const at = game.tray.indexOf(index);
  if (at >= 0) game.tray.splice(at, 1);
  return game;
}

export function popTray(game) {
  game.tray.pop();
  return game;
}

export function clearTray(game) {
  game.tray = [];
  return game;
}

/** Type a letter on the keyboard: take the first free tile showing it.
 *  Returns false when the beach has no free tile with that letter. */
export function typeLetter(game, letter) {
  const ch = letter.toLowerCase();
  for (let i = 0; i < game.beach.length; i++) {
    if (game.beach[i] === ch && !game.tray.includes(i)) {
      game.tray.push(i);
      return true;
    }
  }
  return false;
}

function reject(game, text) {
  game.feedback = { kind: 'bad', text };
  game.shakeTray = true;
  return game;
}

/** Judge the word on the tray. Accepted words score and wash away. */
export function submitWord(game) {
  if (game.phase !== 'playing') return game;
  game.shakeTray = false;
  const word = trayWord(game);
  if (word.length < 3) {
    return reject(game, 'Too short — a word needs at least 3 letters.');
  }
  if (!WORD_SET.has(word)) {
    return reject(game, `"${word.toUpperCase()}" is not in the word list — try another.`);
  }
  const quick = game.lastAcceptMs !== null && game.elapsedMs - game.lastAcceptMs <= COMBO_WINDOW_MS;
  game.combo = quick ? Math.min(game.combo + 1, MAX_COMBO) : 1;
  game.lastAcceptMs = game.elapsedMs;
  const { base, bonus, total } = scoreFor(word, game.combo);
  game.score += total;
  game.found.push({ word, points: total });
  const used = new Set(game.tray);
  const beach = game.beach.map((ch, i) => (used.has(i) ? null : ch));
  game.beach = refillBeach(beach, game.rng);
  game.tray = [];
  game.feedback = {
    kind: 'good',
    text: bonus > 0
      ? `${word.toUpperCase()} +${total} — combo x${game.combo}! The tide brings fresh letters.`
      : `${word.toUpperCase()} +${total} — the tide brings fresh letters.`,
  };
  return game;
}

export function bestWord(game) {
  let best = null;
  for (const entry of game.found) {
    if (!best || entry.points > best.points) best = entry;
  }
  return best;
}
