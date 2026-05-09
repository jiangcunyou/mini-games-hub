/**
 * Snake — canvas game
 */
const CELL = 20;
const COLS = 400 / CELL;
const ROWS = 400 / CELL;

const canvas = document.getElementById("snake-canvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const btnStart = document.getElementById("btn-start");
const btnPause = document.getElementById("btn-pause");
const btnRestart = document.getElementById("btn-restart");

let snake = [];
let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let food = { x: 10, y: 10 };
let score = 0;
let running = false;
let paused = false;
let tickMs = 110;
let lastTick = 0;

function randCell(exclude) {
  const set = new Set(exclude.map((s) => `${s.x},${s.y}`));
  let x;
  let y;
  let guard = 0;
  do {
    x = Math.floor(Math.random() * COLS);
    y = Math.floor(Math.random() * ROWS);
    guard++;
  } while (set.has(`${x},${y}`) && guard < 500);
  return { x, y };
}

function resetGame() {
  snake = [
    { x: 5, y: 10 },
    { x: 4, y: 10 },
    { x: 3, y: 10 },
  ];
  dir = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  score = 0;
  scoreEl.textContent = "0";
  food = randCell(snake);
  paused = false;
}

function drawCell(x, y, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
}

function draw() {
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
  for (let x = 0; x <= COLS; x++) {
    ctx.beginPath();
    ctx.moveTo(x * CELL, 0);
    ctx.lineTo(x * CELL, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= ROWS; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * CELL);
    ctx.lineTo(canvas.width, y * CELL);
    ctx.stroke();
  }

  drawCell(food.x, food.y, "#f472b6");

  for (let i = 0; i < snake.length; i++) {
    const s = snake[i];
    const hue = i === 0 ? "#22c55e" : "#4ade80";
    drawCell(s.x, s.y, hue);
  }

  if (!running && !paused) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 18px DM Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Press Start", canvas.width / 2, canvas.height / 2);
  } else if (paused) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.55)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 16px DM Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Paused", canvas.width / 2, canvas.height / 2);
  }
}

function step() {
  dir = nextDir;
  const head = snake[0];
  const newHead = { x: head.x + dir.x, y: head.y + dir.y };

  if (newHead.x < 0 || newHead.x >= COLS || newHead.y < 0 || newHead.y >= ROWS) {
    gameOver();
    return;
  }
  for (const seg of snake) {
    if (seg.x === newHead.x && seg.y === newHead.y) {
      gameOver();
      return;
    }
  }

  snake.unshift(newHead);

  if (newHead.x === food.x && newHead.y === food.y) {
    score += 10;
    scoreEl.textContent = String(score);
    food = randCell(snake);
    if (tickMs > 65) tickMs -= 2;
  } else {
    snake.pop();
  }
}

function gameOver() {
  running = false;
  paused = false;
  btnPause.disabled = true;
  btnStart.textContent = "Play again";
  window.alert(`Game over! Score: ${score}`);
}

function loop(now) {
  requestAnimationFrame(loop);
  if (!running || paused) {
    draw();
    return;
  }
  if (now - lastTick < tickMs) {
    draw();
    return;
  }
  lastTick = now;
  step();
  draw();
}

function startOrResume() {
  if (!running) {
    resetGame();
    tickMs = 110;
    lastTick = performance.now();
    running = true;
    paused = false;
    btnPause.disabled = false;
    btnStart.textContent = "Start";
  } else if (paused) {
    paused = false;
    btnPause.textContent = "Pause";
  }
}

btnStart.addEventListener("click", () => {
  startOrResume();
});

btnPause.addEventListener("click", () => {
  if (!running) return;
  paused = !paused;
  btnPause.textContent = paused ? "Resume" : "Pause";
});

btnRestart.addEventListener("click", () => {
  resetGame();
  running = false;
  paused = false;
  btnPause.disabled = true;
  btnPause.textContent = "Pause";
  btnStart.textContent = "Start";
  draw();
});

window.addEventListener("keydown", (e) => {
  const k = e.key;
  if (k === " ") {
    e.preventDefault();
    if (running) {
      paused = !paused;
      btnPause.textContent = paused ? "Resume" : "Pause";
    }
    return;
  }
  let nx = nextDir.x;
  let ny = nextDir.y;
  if (k === "ArrowUp") {
    nx = 0;
    ny = -1;
  } else if (k === "ArrowDown") {
    nx = 0;
    ny = 1;
  } else if (k === "ArrowLeft") {
    nx = -1;
    ny = 0;
  } else if (k === "ArrowRight") {
    nx = 1;
    ny = 0;
  } else {
    return;
  }
  e.preventDefault();
  if (nx === -dir.x && ny === -dir.y && snake.length > 1) return;
  nextDir = { x: nx, y: ny };
});

resetGame();
draw();
requestAnimationFrame(loop);
