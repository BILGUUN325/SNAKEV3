const WIDTH = 16;
const HEIGHT = 16;
const board = document.querySelector(".board");
const scoreEl = document.querySelector(".score");

let DIRECTION = "LEFT";
let nextDirection = "LEFT";
let score = 0;
let gameRunning = true;

const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min)) + min;

let food = { x: getRandomInt(0, HEIGHT), y: getRandomInt(0, WIDTH) };
let snake = [
  { x: Math.floor(HEIGHT / 2), y: Math.floor(WIDTH / 2) },
  { x: Math.floor(HEIGHT / 2), y: Math.floor(WIDTH / 2) - 1 },
  { x: Math.floor(HEIGHT / 2), y: Math.floor(WIDTH / 2) - 2 },
];

const drawBoard = () => {
  board.innerHTML = "";
  for (let row = 0; row < HEIGHT; row++) {
    for (let col = 0; col < WIDTH; col++) {
      const tile = document.createElement("div");
      tile.setAttribute("x", row);
      tile.setAttribute("y", col);
      tile.className = "tile";
      board.appendChild(tile);
    }
  }

  const foodEl = document.querySelector(`[x="${food.x}"][y="${food.y}"]`);
  if (foodEl) foodEl.classList.add("food");

  snake.forEach((dot, i) => {
    const cell = document.querySelector(`[x="${dot.x}"][y="${dot.y}"]`);
    if (cell) cell.classList.add(i === 0 ? "head" : "body");
  });
};

let gameInterval;

const gameOver = () => {
  if (!gameRunning) return; // already ended
  gameRunning = false; // stop game logic
  clearInterval(gameInterval); // stop interval immediately

  // delay alert slightly to avoid blocking issues
  setTimeout(() => {
    alert("Game Over! Final score: " + score);
    window.location.reload(); // optional restart
  }, 10);
};

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" && DIRECTION !== "LEFT") nextDirection = "RIGHT";
  else if (e.key === "ArrowLeft" && DIRECTION !== "RIGHT")
    nextDirection = "LEFT";
  else if (e.key === "ArrowDown" && DIRECTION !== "TOP")
    nextDirection = "BOTTOM";
  else if (e.key === "ArrowUp" && DIRECTION !== "BOTTOM") nextDirection = "TOP";
});

drawBoard();

// main game loop
gameInterval = setInterval(() => {
  if (!gameRunning) return;

  DIRECTION = nextDirection;

  let newHead;
  if (DIRECTION === "RIGHT") newHead = { x: snake[0].x, y: snake[0].y + 1 };
  else if (DIRECTION === "LEFT") newHead = { x: snake[0].x, y: snake[0].y - 1 };
  else if (DIRECTION === "BOTTOM")
    newHead = { x: snake[0].x + 1, y: snake[0].y };
  else if (DIRECTION === "TOP") newHead = { x: snake[0].x - 1, y: snake[0].y };

  // wall collision
  if (
    newHead.x < 0 ||
    newHead.x >= HEIGHT ||
    newHead.y < 0 ||
    newHead.y >= WIDTH
  ) {
    return gameOver();
  }

  const newSnake = [newHead];

  // eat food
  if (newHead.x === food.x && newHead.y === food.y) {
    score++;
    scoreEl.textContent = "Score: " + score;
    food = { x: getRandomInt(0, HEIGHT), y: getRandomInt(0, WIDTH) };
    newSnake.push(...snake); // grow snake
  } else {
    newSnake.push(...snake.slice(0, -1)); // move normally
  }

  snake = newSnake;
  drawBoard();
}, 150);
