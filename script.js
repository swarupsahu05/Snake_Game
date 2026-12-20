const board = document.querySelector(".board");

const blockWidth = 20;
const blockHeight = 20;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

// console.log("Columns:", cols);
// console.log("Rows:", rows);

for (let i = 0; i <rows * cols; i++){
    const block = document.createElement('div');
    block.classList.add('block')
    board.appendChild(block)
}