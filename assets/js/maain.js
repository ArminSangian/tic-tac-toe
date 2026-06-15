const cells = document.querySelectorAll(".cell");
const restartBtn = document.querySelector(".restart");
const winline = document.querySelector(".winline");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameactive = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const winClasses = [
  "firsthorizontal",
  "middlehorizontal",
  "finishhorizontal",
  "firstvertical",
  "middlevertical",
  "finishvertical",
  "lefttoright",
  "righttoleft",
];

function checkWin() {
  for (let i = 0; i < winPatterns.length; i++) {
    const [a, b, c] = winPatterns[i];

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameactive = false;

      cells[a].classList.add("khat");
      cells[b].classList.add("khat");
      cells[c].classList.add("khat");

      winline.className = "winline";
      winline.classList.add(winClasses[i]);

      setTimeout(() => alert(`${board[a]} Wins!`), 100);
      return;
    }
  }

  if (!board.includes("")) {
    gameactive = false;
    setTimeout(() => alert("Draw!"), 100);
  }
}

function handleClick(e) {
  const index = e.target.dataset.index;

  if (!gameactive || board[index]) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  e.target.classList.add(currentPlayer === "X" ? "x" : "o");

  checkWin();

  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

cells.forEach(cell => cell.addEventListener("click", handleClick));

restartBtn.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  gameactive = true;
  currentPlayer = "X";

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("khat", "x", "o");
  });

  winline.className = "winline display";
});

































