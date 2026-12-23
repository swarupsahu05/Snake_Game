const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start")
const modal = document.querySelector(".modal")
const startGameModal = document.querySelector(".start-game")
const gameOverModal = document.querySelector(".game-over")
const restartButton = document.querySelector(".btn-restart")
const highScoreElement = document.querySelector("#high-score")
const scoreElement = document.querySelector("#Score")
const timeElement = document.querySelector("#Time")

const blockWidth = 50;
const blockHeight = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let highScore = Number(localStorage.getItem("highScore")) || 0
let score = 0
let seconds = 0
let timerId = null
let intervalId = null
let food = randomFood()
let snake = startSnake()
let direction = "down"

highScoreElement.innerText = highScore

// Board banao
const blocks = {}
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div")
        block.classList.add("block")
        board.appendChild(block)
        blocks[`${row}-${col}`] = block
    }
}

function startSnake() {
    return [{ x: 1, y: 3 }, { x: 1, y: 4 }, { x: 1, y: 5 }]
}

function randomFood() {
    return { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
}

// Timer
function showTime() {
    const min = String(Math.floor(seconds / 60)).padStart(2, "0")
    const sec = String(seconds % 60).padStart(2, "0")
    timeElement.innerText = `${min}-${sec}`
}

function startTimer() {
    clearInterval(timerId)
    seconds = 0
    showTime()
    timerId = setInterval(() => {
        seconds++
        showTime()
    }, 1000)
}

function startGame() {
    modal.style.display = "none"
    clearInterval(intervalId)
    intervalId = setInterval(render, 300)
    startTimer()
}

function gameOver() {
    clearInterval(intervalId)
    clearInterval(timerId)
    modal.style.display = "flex"
    startGameModal.style.display = "none"
    gameOverModal.style.display = "flex"
}

function render() {
    let head = { x: snake[0].x, y: snake[0].y }

    if (direction === "left") head.y--
    else if (direction === "right") head.y++
    else if (direction === "up") head.x--
    else if (direction === "down") head.x++

    // Wall se takkar
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        gameOver()
        return
    }

    const ateFood = head.x === food.x && head.y === food.y

    // Purana snake mitao
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`]?.classList.remove("fill")
    })

    snake.unshift(head)

    if (ateFood) {
        blocks[`${food.x}-${food.y}`]?.classList.remove("food")
        food = randomFood()

        score += 10
        scoreElement.innerText = score

        if (score > highScore) {
            highScore = score
            highScoreElement.innerText = highScore
            localStorage.setItem("highScore", highScore)
        }
    } else {
        snake.pop()
    }

    // Naya snake aur food dikhao
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`]?.classList.add("fill")
    })
    blocks[`${food.x}-${food.y}`]?.classList.add("food")
}

function restartGame() {
    Object.values(blocks).forEach(block => block.classList.remove("fill", "food"))

    score = 0
    scoreElement.innerText = score
    direction = "down"
    snake = startSnake()
    food = randomFood()

    startGame()
}

startButton.addEventListener("click", startGame)
restartButton.addEventListener("click", restartGame)

// Arrow keys
addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") direction = "left"
    else if (event.key === "ArrowRight") direction = "right"
    else if (event.key === "ArrowUp") direction = "up"
    else if (event.key === "ArrowDown") direction = "down"
})