const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset");
const modeSelector = document.getElementById("mode");
const turnIndicator = document.getElementById("turnIndicator");

let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let gameMode = "pvp";

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]  // Diagonals
];

function checkWinner() {
    for (let condition of winConditions) {
        let [a, b, c] = condition;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            gameActive = false;
            if (gameMode === "pvc") {
                statusText.innerText = currentPlayer === "X" ? "Player Wins!" : "AI Wins!";
            } else {
                statusText.innerText = `${currentPlayer === "X" ? "Player 1" : "Player 2"} Wins!`;
            }
            return;
        }
    }

    if (!gameBoard.includes("")) {
        gameActive = false;
        statusText.innerText = "It's a Draw!";
    }
}

function updateTurnIndicator() {
    if (!gameActive) return;

    if (gameMode === "pvc") {
        turnIndicator.innerText = currentPlayer === "X" ? "Player's Turn (X)" : "AI's Turn (O)";
    } else {
        turnIndicator.innerText = currentPlayer === "X" ? "Player 1's Turn (X)" : "Player 2's Turn (O)";
    }
}

function handleClick(event) {
    const index = event.target.dataset.index;

    if (gameBoard[index] || !gameActive) return;

    gameBoard[index] = currentPlayer;
    event.target.innerText = currentPlayer;
    event.target.classList.add("taken");

    checkWinner();

    if (gameActive) {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        updateTurnIndicator();

        if (gameMode === "pvc" && currentPlayer === "O") {
            setTimeout(computerMove, 500); 
        }
    }
}

function computerMove() {
    let availableCells = gameBoard.map((val, idx) => (val === "" ? idx : null)).filter(val => val !== null);

    if (availableCells.length === 0) return;

    let randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];

    gameBoard[randomIndex] = "O";
    cells[randomIndex].innerText = "O";
    cells[randomIndex].classList.add("taken");

    checkWinner();

    if (gameActive) {
        currentPlayer = "X";
        updateTurnIndicator();
    }
}

function resetGame() {
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    statusText.innerText = "";
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove("taken");
    });
    updateTurnIndicator();
}

function changeMode() {
    gameMode = modeSelector.value;
    resetGame();
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
resetButton.addEventListener("click", resetGame);
modeSelector.addEventListener("change", changeMode);

// Initialize turn indicator
updateTurnIndicator();
