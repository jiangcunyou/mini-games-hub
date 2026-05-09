/**
 * 4×4 sliding puzzle — numbers 1–15 + empty (0)
 */
const SIZE = 4;
const EMPTY = 0;

const gridEl = document.getElementById("slide-grid");
const movesEl = document.getElementById("slide-moves");
const btnShuffle = document.getElementById("btn-shuffle");

/** @type {number[]} length 16, values 0..15 */
let board = [];
let moves = 0;

function solvedBoard() {
  const b = [];
  for (let i = 1; i <= SIZE * SIZE - 1; i++) b.push(i);
  b.push(EMPTY);
  return b;
}

function cloneBoard(b) {
  return [...b];
}

function emptyIndex(b) {
  return b.indexOf(EMPTY);
}

function neighbors(idx) {
  const r = Math.floor(idx / SIZE);
  const c = idx % SIZE;
  const out = [];
  if (r > 0) out.push(idx - SIZE);
  if (r < SIZE - 1) out.push(idx + SIZE);
  if (c > 0) out.push(idx - 1);
  if (c < SIZE - 1) out.push(idx + 1);
  return out;
}

function swap(b, i, j) {
  const next = cloneBoard(b);
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

function isSolved(b) {
  const sol = solvedBoard();
  for (let i = 0; i < sol.length; i++) if (b[i] !== sol[i]) return false;
  return true;
}

function shuffleBoard() {
  let b = solvedBoard();
  const ei = emptyIndex(b);
  let last = -1;
  for (let n = 0; n < 240; n++) {
    const opts = neighbors(emptyIndex(b)).filter((x) => x !== last);
    const pick = opts[Math.floor(Math.random() * opts.length)];
    last = emptyIndex(b);
    b = swap(b, emptyIndex(b), pick);
  }
  board = b;
  moves = 0;
  movesEl.textContent = "0";
  render();
}

function tryMove(tileIndex) {
  const ei = emptyIndex(board);
  const nbr = neighbors(ei);
  if (!nbr.includes(tileIndex)) return;
  board = swap(board, ei, tileIndex);
  moves += 1;
  movesEl.textContent = String(moves);
  render();
  if (isSolved(board)) {
    setTimeout(() => window.alert(`Solved in ${moves} moves!`), 120);
  }
}

function render() {
  gridEl.innerHTML = "";
  board.forEach((val, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slide-tile";
    if (val === EMPTY) {
      btn.classList.add("empty");
      btn.disabled = true;
      btn.textContent = "";
      btn.setAttribute("aria-label", "Empty");
    } else {
      btn.textContent = String(val);
      btn.setAttribute("aria-label", `Tile ${val}`);
      btn.addEventListener("click", () => tryMove(idx));
    }
    gridEl.appendChild(btn);
  });
}

btnShuffle.addEventListener("click", shuffleBoard);

shuffleBoard();
