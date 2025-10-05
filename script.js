const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");
const clickSound = document.getElementById("clickSound");

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

initializeGame();

function initializeGame() {
  cells.forEach(cell => cell.addEventListener("click", cellClicked));
  restartBtn.addEventListener("click", restartGame);
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  running = true;
}

function cellClicked() {
  const index = this.getAttribute("data-index");
  if (options[index] !== "" || !running) return;

  clickSound.play();
  updateCell(this, index);
  checkWinner();
}

function updateCell(cell, index) {
  options[index] = currentPlayer;
  cell.textContent = currentPlayer;
}

function changePlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  let roundWon = false;

  for (let i = 0; i < winConditions.length; i++) {
    const [a,b,c] = winConditions[i];
    if (options[a] && options[a] === options[b] && options[a] === options[c]) {
      roundWon = true;
      highlightWinner([a,b,c]);
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `🎉 Player ${currentPlayer} Wins! 🎉`;
    running = false;
  } else if (!options.includes("")) {
    statusText.textContent = "😐 It's a Draw!";
    running = false;
  } else {
    changePlayer();
  }
}

function highlightWinner(indices) {
  indices.forEach(i => {
    cells[i].style.background = "linear-gradient(90deg, #00ffcc, #00ff66)";
    cells[i].style.color = "#000";
  });
}

function restartGame() {
  currentPlayer = "X";
  options = ["", "", "", "", "", "", "", "", ""];
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.style.background = "rgba(255,255,255,0.08)";
    cell.style.color = "#00ffcc";
  });
  running = true;
}
