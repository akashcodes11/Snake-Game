const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const gameOverDiv = document.getElementById('gameOver');
const restartBtn = document.getElementById('restartBtn');
const playAgainBtn = document.getElementById('playAgainBtn');

const box = 20;
const canvasSize = 400;

let snake;
let direction;
let food;
let score;
let game = null;

function initGame() {
  snake = [{ x: 9 * box, y: 10 * box }];
  direction = ''; // no movement until key press
  food = generateFood();
  score = 0;
  scoreDisplay.textContent = score;
  gameOverDiv.classList.add('hidden');
  if (game) clearInterval(game);
  game = setInterval(draw, 150);
}

function generateFood() {
  return {
    x: Math.floor(Math.random() * (canvasSize / box)) * box,
    y: Math.floor(Math.random() * (canvasSize / box)) * box,
  };
}

function draw() {
  ctx.clearRect(0, 0, canvasSize, canvasSize);

  // Draw snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? '#0f0' : '#0a0';
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // Draw food
  ctx.fillStyle = '#f00';
  ctx.fillRect(food.x, food.y, box, box);

  if (direction === '') return; // wait for first move

  // Move snake
  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === 'LEFT') headX -= box;
  if (direction === 'UP') headY -= box;
  if (direction === 'RIGHT') headX += box;
  if (direction === 'DOWN') headY += box;

  // Game over conditions
  if (
    headX < 0 || headY < 0 ||
    headX >= canvasSize || headY >= canvasSize ||
    collision(headX, headY, snake)
  ) {
    clearInterval(game);
    game = null;
    gameOverDiv.classList.remove('hidden');
    return;
  }

  let newHead = { x: headX, y: headY };

  // Eat food
  if (headX === food.x && headY === food.y) {
    score++;
    scoreDisplay.textContent = score;
    food = generateFood();
  } else {
    snake.pop();
  }

  snake.unshift(newHead);
}

function changeDirection(event) {
  const key = event.keyCode;

  if (!game) return; // don't accept keys when game is stopped

  if (key === 37 && direction !== 'RIGHT') direction = 'LEFT';
  else if (key === 38 && direction !== 'DOWN') direction = 'UP';
  else if (key === 39 && direction !== 'LEFT') direction = 'RIGHT';
  else if (key === 40 && direction !== 'UP') direction = 'DOWN';
}

function collision(x, y, array) {
  return array.some(part => part.x === x && part.y === y);
}

function restartGame() {
  initGame();
}

document.addEventListener('keydown', changeDirection);
restartBtn.addEventListener('click', restartGame);
playAgainBtn.addEventListener('click', restartGame);

// ----------------- Mobile: swipe on canvas -----------------
let touchStartX = 0, touchStartY = 0;

canvas.addEventListener('touchstart', function (e) {
  const touch = e.touches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
  // Prevent page scroll while touching the canvas
  e.preventDefault();
}, { passive: false });

canvas.addEventListener('touchend', function (e) {
  const touch = e.changedTouches[0];
  const dx = touch.clientX - touchStartX;
  const dy = touch.clientY - touchStartY;

  // ignore tiny taps
  if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;

  if (Math.abs(dx) > Math.abs(dy)) {
    // horizontal swipe
    if (dx > 0 && direction !== 'LEFT') direction = 'RIGHT';
    else if (dx < 0 && direction !== 'RIGHT') direction = 'LEFT';
  } else {
    // vertical swipe
    if (dy > 0 && direction !== 'UP') direction = 'DOWN';
    else if (dy < 0 && direction !== 'DOWN') direction = 'UP';
  }
}, { passive: false });

// ----------------- Mobile: on-screen buttons (if present) -----------------
const upBtn = document.getElementById('upBtn');
const downBtn = document.getElementById('downBtn');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');

if (upBtn) {
  upBtn.addEventListener('click', () => { if (direction !== 'DOWN') direction = 'UP'; });
  upBtn.addEventListener('touchstart', (e) => { e.preventDefault(); if (direction !== 'DOWN') direction = 'UP'; }, { passive: false });
}
if (downBtn) {
  downBtn.addEventListener('click', () => { if (direction !== 'UP') direction = 'DOWN'; });
  downBtn.addEventListener('touchstart', (e) => { e.preventDefault(); if (direction !== 'UP') direction = 'DOWN'; }, { passive: false });
}
if (leftBtn) {
  leftBtn.addEventListener('click', () => { if (direction !== 'RIGHT') direction = 'LEFT'; });
  leftBtn.addEventListener('touchstart', (e) => { e.preventDefault(); if (direction !== 'RIGHT') direction = 'LEFT'; }, { passive: false });
}
if (rightBtn) {
  rightBtn.addEventListener('click', () => { if (direction !== 'LEFT') direction = 'RIGHT'; });
  rightBtn.addEventListener('touchstart', (e) => { e.preventDefault(); if (direction !== 'LEFT') direction = 'RIGHT'; }, { passive: false });
}


initGame(); // initialize on page load
