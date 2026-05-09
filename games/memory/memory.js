/**
 * Memory — pair matching (DOM)
 */
const SYMBOLS = ["🍎", "🍋", "🍇", "🍊", "🫐", "🍒", "🥝", "🍑"];

const boardEl = document.getElementById("memory-board");
const movesEl = document.getElementById("moves");
const pairsEl = document.getElementById("pairs");
const btnNew = document.getElementById("btn-new-game");

let cards = [];
let flipped = [];
let moves = 0;
let matched = 0;
let lock = false;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck() {
  const deck = [];
  for (const s of SYMBOLS) {
    deck.push({ symbol: s, id: deck.length });
    deck.push({ symbol: s, id: deck.length });
  }
  return shuffle(deck);
}

function renderBoard() {
  boardEl.innerHTML = "";
  cards.forEach((card, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "memory-card";
    btn.dataset.index = String(index);
    btn.setAttribute("aria-label", "Card");
    const face = document.createElement("span");
    face.className = "memory-card-inner";
    face.innerHTML = `<span class="memory-card-back" aria-hidden="true">?</span><span class="memory-card-front" aria-hidden="true">${card.symbol}</span>`;
    btn.appendChild(face);
    btn.addEventListener("click", () => onCardClick(index));
    boardEl.appendChild(btn);
  });
}

function updateUi() {
  movesEl.textContent = String(moves);
  pairsEl.textContent = String(matched);
}

function onCardClick(index) {
  const card = cards[index];
  if (lock || card.matched || card.faceUp) return;

  card.faceUp = true;
  const btn = boardEl.querySelector(`[data-index="${index}"]`);
  btn.classList.add("is-flipped");
  flipped.push(index);

  if (flipped.length < 2) return;

  moves += 1;
  updateUi();
  lock = true;

  const i0 = flipped[0];
  const i1 = flipped[1];
  const c0 = cards[i0];
  const c1 = cards[i1];

  if (c0.symbol === c1.symbol) {
    c0.matched = true;
    c1.matched = true;
    matched += 1;
    updateUi();
    boardEl.querySelector(`[data-index="${i0}"]`).classList.add("is-matched");
    boardEl.querySelector(`[data-index="${i1}"]`).classList.add("is-matched");
    flipped = [];
    lock = false;
    if (matched === 8) {
      setTimeout(() => window.alert(`You win in ${moves} moves!`), 150);
    }
  } else {
    setTimeout(() => {
      c0.faceUp = false;
      c1.faceUp = false;
      boardEl.querySelector(`[data-index="${i0}"]`).classList.remove("is-flipped");
      boardEl.querySelector(`[data-index="${i1}"]`).classList.remove("is-flipped");
      flipped = [];
      lock = false;
    }, 700);
  }
}

function newGame() {
  cards = buildDeck().map((c) => ({ ...c, faceUp: false, matched: false }));
  flipped = [];
  moves = 0;
  matched = 0;
  lock = false;
  updateUi();
  renderBoard();
}

btnNew.addEventListener("click", newGame);

newGame();
