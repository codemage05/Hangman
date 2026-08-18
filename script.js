const words = {
  easy: ['apple', 'mango', 'grape', 'lemon', 'melon', 'peach', 'plum', 'pear'],
  medium: ['python',javascript', 'hangman', 'developer', 'keyboard', 'monitor', 'keyboard'],
  hard: ['javascript', 'programming', 'developer', 'framework', 'algorithm', 'terminal']
};

const wordBank = words.easy;
let selectedWord = '';
let guessedLetters = [];
let remainingLives = 6;
let correctGuesses = 0;

const canvas = document.getElementById('hangCanvas');
const ctx = canvas.getContext('2d');

function drawHangman(parts) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  ctx.strokeStyle = '#ff6b6b';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const x0 = 100;
  const y0 = 280;

  ctx.beginPath();
  if (parts & 1) { // head
    ctx.arc(x0, y0 + 50, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#ff6b6b';
    ctx.fill();
  }
  if (parts & 2) { // body
    ctx.moveTo(x0, y0 + 80);
    ctx.lineTo(x0, y0 + 150);
  }
  if (parts & 4) { // left arm
    ctx.moveTo(x0, y0 + 90);
    ctx.lineTo(x0 - 50, y0 + 120);
  }
  if (parts & 8) { // right arm
    ctx.moveTo(x0, y0 + 90);
    ctx.lineTo(x0 + 50, y0 + 120);
  }
  if (parts & 16) { // left leg
    ctx.moveTo(x0, y0 + 150);
    ctx.lineTo(x0 - 50, y0 + 210);
  }
  if (parts & 32) { // right leg
    ctx.moveTo(x0, y0 + 150);
    ctx.lineTo(x0 + 50, y0 + 210);
  }

  ctx.stroke();
}

function drawGallows() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  ctx.strokeStyle = '#ff6b6b';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const x0 = 100;
  const y0 = 280;

  // Top bar
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0 + 120, y0);
  ctx.stroke();

  // Vertical post
  ctx.beginPath();
  ctx.moveTo(x0 + 60, y0);
  ctx.lineTo(x0 + 60, y0 + 200);
  ctx.stroke();

  // Rope
  ctx.beginPath();
  ctx.moveTo(x0 + 110, y0 + 20);
  ctx.lineTo(x0 + 110, y0 + 50);
  ctx.stroke();
}

function initGame() {
  selectedWord = wordBank[Math.floor(Math.random() * wordBank.length)].toUpperCase();
  guessedLetters = [];
  remainingLives = 6;
  correctGuesses = 0;

  document.getElementById('lives').textContent = remainingLives;
  document.getElementById('message').textContent = '';

  const wordDisplay = selectedWord.split('').map(letter => 
    guessedLetters.includes(letter) ? letter : '_'
  ).join(' ');

  document.getElementById('wordArea').innerHTML = `
    <div class="category">Category: ${getCategory()}</div>
    <div class="progress">${wordDisplay}</div>
  `;

  drawGallows();
  remainingLives = 6;
  document.getElementById('lives').textContent = remainingLives;

  document.querySelectorAll('.key-btn').forEach(btn => {
    btn.classList.remove('correct', 'disabled', 'wrong');
    btn.disabled = false;
  });
}

function getCategory() {
  if (wordBank === words.easy) return 'Easy';
  if (wordBank === words.medium) return 'Medium';
  return 'Hard';
}

function handleGuess(letter) {
  if (guessedLetters.includes(letter)) return;

  guessedLetters.push(letter);

  if (selectedWord.includes(letter)) {
    correctGuesses++;
    updateWordDisplay();
    document.querySelector(`[data-letter="${letter}"]`).classList.add('correct');
    
    checkWin();
  } else {
    remainingLives--;
    updateLivesDisplay();
    document.querySelector(`[data-letter="${letter}"]`).classList.add('wrong');
    document.querySelector(`[data-letter="${letter}"]`).classList.add('disabled');
    drawHangman(7 - remainingLives);
    
    if (remainingLives === 0) {
      setMessage(`Game over! The word was: ${selectedWord}`);
      setTimeout(initGame, 2000);
    }
  }
}

function updateWordDisplay() {
  const wordDisplay = selectedWord.split('').map(letter => 
    guessedLetters.includes(letter) ? letter : '_'
  ).join(' ');
  document.querySelector('.progress').textContent = wordDisplay;
  
  if (!document.querySelector('.progress').textContent.includes('_')) {
    setMessage('Congratulations! You won!');
    setTimeout(initGame, 2000);
  }
}

function updateLivesDisplay() {
  document.getElementById('lives').textContent = remainingLives;
}

function setMessage(msg) {
  document.getElementById('message').textContent = msg;
}

function initKeys() {
  const keys = document.querySelectorAll('.key-btn');
  keys.forEach(key => {
    key.addEventListener('click', () => {
      handleGuess(key.dataset.letter);
    });
  });
}

function startGame() {
  initGame();
  initKeys();
  drawGallows();
}

startGame();

document.getElementById('resetBtn').addEventListener('click', startGame);