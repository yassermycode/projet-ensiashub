const WINNING_COMBOS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // lignes
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // colonnes
  [0, 4, 8],
  [2, 4, 6], // diagonales
];

const cells = document.querySelectorAll(".cell");
const statusEl = document.getElementById("status");
const overlay = document.getElementById("overlay");
const resultIcon = document.getElementById("result-icon");
const resultText = document.getElementById("result-text");
const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");
const scoreDraw = document.getElementById("score-draw");

document.getElementById("restart-btn").addEventListener("click", startGame);
document
  .getElementById("reset-score-btn")
  .addEventListener("click", resetScores);
document.getElementById("play-again-btn").addEventListener("click", () => {
  overlay.classList.remove("show");
  startGame();
});

let board, currentPlayer, gameOver;
let scores = { X: 0, O: 0, draw: 0 };

function startGame() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.className = "cell";
  });

  setStatus();
}

function setStatus(msg) {
  if (msg) {
    statusEl.innerHTML = msg;
  } else {
    const color = currentPlayer === "X" ? "x-label" : "o-label";
    statusEl.innerHTML = `Tour du joueur <span class="${color}">${currentPlayer}</span>`;
  }
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const idx = parseInt(cell.dataset.index);
    if (gameOver || board[idx]) return;

    board[idx] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase(), "taken", "pop");

    const winCombo = checkWin();
    if (winCombo) {
      highlightWinners(winCombo);
      scores[currentPlayer]++;
      updateScores();
      gameOver = true;
      setTimeout(() => showResult("win"), 700);
      return;
    }

    if (board.every((v) => v)) {
      scores.draw++;
      updateScores();
      gameOver = true;
      setTimeout(() => showResult("draw"), 400);
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    setStatus();
  });
});

function checkWin() {
  return (
    WINNING_COMBOS.find((combo) =>
      combo.every((i) => board[i] === currentPlayer),
    ) || null
  );
}

function highlightWinners(combo) {
  combo.forEach((i) => cells[i].classList.add("winner"));
}

function showResult(type) {
  if (type === "win") {
    const icon = currentPlayer === "X" ? "✖" : "⭕";
    const color = currentPlayer === "X" ? "#e74c3c" : "#3498db";
    resultIcon.textContent = icon;
    resultIcon.style.color = color;
    resultText.textContent = `Le joueur ${currentPlayer} a gagné !`;
  } else {
    resultIcon.textContent = "🤝";
    resultIcon.style.color = "#f0c040";
    resultText.textContent = "Match nul !";
  }
  overlay.classList.add("show");
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draw;
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScores();
  startGame();
}

// Démarrage
startGame();
