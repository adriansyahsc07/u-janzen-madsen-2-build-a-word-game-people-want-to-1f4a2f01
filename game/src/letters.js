// Word Tide — the tide itself: how letters wash in.
//
// Letters are drawn from a weighted bag (common letters often, rare ones
// seldom, vowels plentiful), because a beach a player cannot spell from
// is no fun. Two promises are kept on every refill:
//   1. at least three of the nine tiles are vowels;
//   2. at least one word from the list can be spelled from the beach —
//      if the draw fails that, a word is planted in the sand and the
//      rest of the tiles wash in around it.

import { spellableWords, WORDS } from './words.js';

export const VOWELS = 'aeiou';

// Letter weights, roughly how often each letter shows up in everyday
// English words: e is everywhere, q and z are treats.
const LETTER_WEIGHTS = {
  a: 9, b: 2, c: 2, d: 4, e: 12, f: 2, g: 3, h: 2, i: 9, j: 1, k: 1, l: 4,
  m: 2, n: 6, o: 8, p: 2, q: 1, r: 6, s: 4, t: 6, u: 4, v: 2, w: 2, x: 1,
  y: 2, z: 1,
};
const BAG = Object.entries(LETTER_WEIGHTS)
  .map(([ch, n]) => ch.repeat(n))
  .join('');

/** A small seeded random generator, so screenshot scenes are the same
 *  beach every time they are rendered. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function drawLetter(rng) {
  return BAG[Math.floor(rng() * BAG.length)];
}

function drawVowel(rng) {
  return VOWELS[Math.floor(rng() * VOWELS.length)];
}

function shuffled(list, rng) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Wash a fresh tile into every empty slot of the beach, keeping both
 *  promises. `beach` is an array of 9 slots, each a letter or null. */
export function refillBeach(beach, rng) {
  const next = beach.map((ch) => ch);
  for (let i = 0; i < next.length; i++) {
    if (next[i] === null) next[i] = drawLetter(rng);
  }
  // Promise 1: at least three vowels on the beach.
  let vowels = next.filter((ch) => VOWELS.includes(ch)).length;
  for (let i = 0; vowels < 3 && i < next.length; i++) {
    if (!VOWELS.includes(next[i])) {
      next[i] = drawVowel(rng);
      vowels++;
    }
  }
  // Promise 2: at least one spellable word. If the tide failed, plant one.
  if (spellableWords(next).length === 0) {
    const plantable = WORDS.filter((w) => w.length >= 4 && w.length <= 7);
    const word = plantable[Math.floor(rng() * plantable.length)];
    const letters = shuffled(word.split(''), rng);
    for (let i = 0; i < letters.length; i++) next[i] = letters[i];
  }
  return next;
}

/** A brand-new beach of nine tiles. */
export function freshBeach(rng) {
  return refillBeach(Array(9).fill(null), rng);
}
