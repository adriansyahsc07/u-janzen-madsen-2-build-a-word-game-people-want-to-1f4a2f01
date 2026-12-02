// Word Tide — the page: drawing the state, reading clicks and keys,
// running the round clock, and staging the still scenes the screenshots
// are taken from (?shot=howto|play|combo|end&seed=1 freezes a moment of
// the game so its pictures are the same every time).

import {
  createGame, startRound, tick, pickTile, unpickTile, popTray, clearTray,
  typeLetter, submitWord, trayWord, timeLeft, bestWord, ROUND_SECONDS,
} from './game.js';
import { mulberry32 } from './letters.js';
import { canSpell } from './words.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') || '1');

const els = {
  score: document.getElementById('score'),
  timer: document.getElementById('timer'),
  combo: document.getElementById('combo'),
  wordCount: document.getElementById('wordCount'),
  feedback: document.getElementById('feedback'),
  tray: document.getElementById('tray'),
  beach: document.getElementById('beach'),
  found: document.getElementById('found'),
  howto: document.getElementById('howtoOverlay'),
  end: document.getElementById('endOverlay'),
  finalScore: document.getElementById('finalScore'),
  bestLine: document.getElementById('bestLine'),
  foundLine: document.getElementById('foundLine'),
  endWords: document.getElementById('endWords'),
};

let game = createGame(mulberry32(seed));
let roundStart = null; // performance.now() when the live round began
let frozen = false; // screenshot scenes stop the clock

function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function render() {
  els.score.textContent = String(game.score);
  els.timer.textContent = formatTime(timeLeft(game));
  els.combo.textContent = game.combo > 1 ? `x${game.combo}` : '—';
  els.wordCount.textContent = String(game.found.length);
  els.feedback.textContent = game.feedback.text;
  els.feedback.className = `feedback ${game.feedback.kind}`;

  els.tray.innerHTML = '';
  for (const index of game.tray) {
    const span = document.createElement('span');
    span.className = 'tray-letter';
    span.textContent = game.beach[index].toUpperCase();
    els.tray.appendChild(span);
  }
  if (game.shakeTray) {
    els.tray.classList.remove('shake');
    void els.tray.offsetWidth; // restart the animation
    els.tray.classList.add('shake');
    game.shakeTray = false;
  }

  els.beach.innerHTML = '';
  game.beach.forEach((letter, index) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile' + (game.tray.includes(index) ? ' picked' : '');
    tile.textContent = letter.toUpperCase();
    tile.addEventListener('click', () => {
      if (game.tray.includes(index)) unpickTile(game, index);
      else pickTile(game, index);
      render();
    });
    els.beach.appendChild(tile);
  });

  els.found.innerHTML = '';
  for (const entry of game.found) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.innerHTML = `${entry.word.toUpperCase()} <small>+${entry.points}</small>`;
    els.found.appendChild(chip);
  }

  els.howto.classList.toggle('hidden', game.phase !== 'howto');
  if (game.phase === 'over') showEnd();
  else els.end.classList.add('hidden');
}

function showEnd() {
  const best = bestWord(game);
  els.finalScore.textContent = String(game.score);
  els.bestLine.textContent = best
    ? `Best word: ${best.word.toUpperCase()} (+${best.points})`
    : 'Best word: —';
  els.foundLine.textContent = `Words found: ${game.found.length}`;
  els.endWords.innerHTML = '';
  for (const entry of game.found) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.innerHTML = `${entry.word.toUpperCase()} <small>+${entry.points}</small>`;
    els.endWords.appendChild(chip);
  }
  els.end.classList.remove('hidden');
}

function beginRound() {
  startRound(game);
  roundStart = performance.now();
  render();
}

document.getElementById('startBtn').addEventListener('click', beginRound);
document.getElementById('playAgainBtn').addEventListener('click', beginRound);
document.getElementById('helpBtn').addEventListener('click', () => {
  if (game.phase === 'playing') return; // the round clock keeps the beach honest
  game.phase = 'howto';
  render();
});
document.getElementById('submitBtn').addEventListener('click', () => { submitWord(game); render(); });
document.getElementById('clearBtn').addEventListener('click', () => { clearTray(game); render(); });

document.addEventListener('keydown', (event) => {
  if (game.phase !== 'playing') {
    if (event.key === 'Enter' && game.phase !== 'playing') beginRound();
    return;
  }
  if (event.key === 'Enter') { submitWord(game); render(); }
  else if (event.key === 'Backspace') { event.preventDefault(); popTray(game); render(); }
  else if (event.key === 'Escape') { clearTray(game); render(); }
  else if (/^[a-zA-Z]$/.test(event.key)) {
    const before = trayWord(game);
    if (!typeLetter(game, event.key)) {
      game.feedback = {
        kind: 'bad',
        text: `"${event.key.toUpperCase()}" is not on the beach — pick from the tiles that washed in.`,
      };
    } else if (trayWord(game) === before) {
      return;
    }
    render();
  }
});

function loop() {
  if (!frozen && game.phase === 'playing' && roundStart !== null) {
    tick(game, performance.now() - roundStart);
    render();
  }
  requestAnimationFrame(loop);
}

// ---- still scenes for the screenshots -------------------------------------

function stageTrayWord(word) {
  // Pick the tiles that spell `word` out of the beach, in order.
  const pool = game.beach.map((ch) => ch);
  if (!canSpell(pool, word)) return;
  game.tray = [];
  const used = new Set();
  for (const ch of word) {
    for (let i = 0; i < pool.length; i++) {
      if (pool[i] === ch && !used.has(i)) { used.add(i); game.tray.push(i); break; }
    }
  }
}

function stagePlay() {
  beginRound();
  frozen = true;
  game.elapsedMs = (ROUND_SECONDS - 47) * 1000;
  // A fixed beach, so the tray word below is spellable in every render:
  // it hides STAR (on the tray), WAVE, TRADE and STAVE.
  game.beach = ['s', 't', 'a', 'r', 'w', 'a', 'v', 'e', 'd'];
  game.found = [
    { word: 'wave', points: 185 },
    { word: 'sand', points: 160 },
  ];
  game.score = 525;
  game.combo = 2;
  game.feedback = { kind: 'good', text: 'SAND +160 — nice one! Keep the combo alive.' };
  stageTrayWord('star');
  if (game.tray.length === 0) stageTrayWord('tide');
  render();
}

function stageCombo() {
  beginRound();
  frozen = true;
  game.elapsedMs = (ROUND_SECONDS - 31) * 1000;
  game.found = [
    { word: 'wave', points: 185 },
    { word: 'sand', points: 160 },
    { word: 'tide', points: 185 },
    { word: 'star', points: 210 },
    { word: 'castle', points: 385 },
  ];
  game.score = 1125;
  game.combo = 3;
  game.feedback = { kind: 'good', text: 'CASTLE +385 — combo x3! The tide brings fresh letters.' };
  render();
}

function stageEnd() {
  beginRound();
  frozen = true;
  game.found = [
    { word: 'wave', points: 185 },
    { word: 'sand', points: 160 },
    { word: 'tide', points: 185 },
    { word: 'star', points: 160 },
    { word: 'castle', points: 385 },
    { word: 'pearl', points: 250 },
    { word: 'drift', points: 275 },
    { word: 'coast', points: 250 },
  ];
  game.score = 1850;
  game.combo = 1;
  game.elapsedMs = ROUND_SECONDS * 1000;
  game.phase = 'over';
  game.feedback = { kind: 'info', text: "Time's up — the tide has gone out." };
  render();
}

if (shot === 'play') stagePlay();
else if (shot === 'combo') stageCombo();
else if (shot === 'end') stageEnd();
else render(); // 'howto' and plain play both open on the how-to panel

requestAnimationFrame(loop);
