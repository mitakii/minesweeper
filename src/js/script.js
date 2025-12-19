import { Timer } from "./timer.js";

const height = 10;
const width = 10;
const minesCount = 10;
let gameStarted = false;
let steppedOnMine = false;
const cellsToReveal = height * width - minesCount
let revealedCells = 0;
let board = [];


const boardRoot = document.getElementById("board");
document.getElementById("reset").addEventListener("click", resetBoard);
boardRoot.style.gridTemplateRows = `repeat(${height}, 32px)`;
boardRoot.style.gridTemplateColumns = `repeat(${width}, 32px)`;

const timer = new Timer();

function initBoard() {
    for (let i = 0; i < height; i++) {
        board[i] = [];
        for (let j = 0; j < width; j++) {
            board[i][j] = {
                isMine: false,
                minesCount: 0,
                isRevealed: false,
                isMarked: false,
            }

            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.row = i;
            cell.dataset.col = j;
            cell.addEventListener("click", () => revealCell(i, j));
            boardRoot.appendChild(cell);
        }
    }
    seedMines();
}

function seedMines() {
    let minesPlaced = 0;
    while (minesPlaced < minesCount) {
        let row = Math.floor(Math.random() * height);
        let col = Math.floor(Math.random() * width);

        if (!board[row][col].isMine) {
            board[row][col].isMine = true;

            // seed mines count
            for (let i = -1; i <= 1; i++) {
                let tRow = row + i;

                for (let j = -1; j <= 1; j++) {
                    let tCol = col + j;
                    if (tRow >= 0
                        && tRow < height
                        && tCol >= 0
                        && tCol < width
                        && !board[tRow][tCol].isMine
                    ) {
                        board[tRow][tCol].minesCount++;
                    }
                }
            }

            minesPlaced++;
        }
    }
}

function revealCell(row, col) {
    if (row < 0
        && row >= height
        && col < 0
        && col >= width
        || board[row][col].isRevealed
        || steppedOnMine) {
        return;
    }

    
    if (!gameStarted) {
        gameStarted = true;
        timer.start();
    }

    board[row][col].isRevealed = true;
    
    let cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    if (board[row][col].isMine) {
        gameStarted = false;
        steppedOnMine = true;

        timer.stop();
        revealAllMines();
        return;
    }
    else if (board[row][col].minesCount === 0) {

        for (let i = -1; i <= 1; i++) {
            let tRow = row + i;

            for (let j = -1; j <= 1; j++) {
                let tCol = col + j;
                if (tRow >= 0
                    && tRow < height
                    && tCol >= 0
                    && tCol < width
                    && !board[tRow][tCol].isMine
                ) {
                    revealCell(tRow, tCol);
                }
            }
        }
    }
    else {
        cell.textContent = board[row][col].minesCount;
    }
    cell.classList.add("revealed");

    revealedCells++;

    if (revealedCells === cellsToReveal) {
        timer.stop();
        revealAllMines();
    }
}

function revealAllMines() {
    for (let i = 0; i < height; i++) {
        for (let j = 0; j < width; j++) {
            if (board[i][j].isMine) {
                //board[i][j].isRevealed = true;

                let cell = document.querySelector(`[data-row="${i}"][data-col="${j}"]`);
                if (board[i][j].isRevealed)
                    cell.classList.add("mineCell");

                let img = document.createElement("img");
                img.src = "assets/img/mine.svg";
                img.classList.add("mine");
                cell.appendChild(img);
            }
        }
    }
}

function resetBoard() {
    for (let i = 0; i < height; i++) {
        for (let j = 0; j < width; j++) {
            board[i][j] = {
                isMine: false,
                minesCount: 0,
                isRevealed: false,
                isMarked: false,
            }
            let cell = document.querySelector(`[data-row="${i}"][data-col="${j}"]`);
            cell.classList.remove("mineCell", "revealed");
            cell.textContent = "";
            cell.innerHTML = "";
        }
    }

    steppedOnMine = false;
    gameStarted = false;
    revealedCells = 0;

    timer.reset();
    seedMines();
}

document.addEventListener("DOMContentLoaded", initBoard);