const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const guessForm = document.getElementById("guessForm");
const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const restartBtn = document.getElementById("restartBtn");
const attemptsCount = document.getElementById("attemptsCount");
const feedbackBox = document.getElementById("feedbackBox");
const historyList = document.getElementById("historyList");
const minBoundEl = document.getElementById("minBound");
const maxBoundEl = document.getElementById("maxBound");
const rangeBar = document.getElementById("rangeBar");

let secretNumber = generateSecretNumber();
let attempts = 0;
let lowBound = MIN_NUMBER;
let highBound = MAX_NUMBER;
let gameOver = false;

function generateSecretNumber() {
  return Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
}

function setFeedback(message, variant) {
  feedbackBox.className = `alert alert-${variant} game-alert mb-4 pop`;
  feedbackBox.textContent = message;
  window.setTimeout(() => feedbackBox.classList.remove("pop"), 180);
}

function updateRangeBar() {
  minBoundEl.textContent = lowBound;
  maxBoundEl.textContent = highBound;
  const span = Math.max(highBound - lowBound, 0);
  const widthPercent = Math.max(6, Math.round((span / (MAX_NUMBER - MIN_NUMBER)) * 100));
  rangeBar.style.width = `${widthPercent}%`;
}

function addHistoryChip(guess, status) {
  if (attempts === 1) {
    historyList.innerHTML = "";
  }

  const chip = document.createElement("span");
  const colorClass =
    status === "low"
      ? "text-bg-warning"
      : status === "high"
      ? "text-bg-danger"
      : "text-bg-success";

  chip.className = `guess-chip ${colorClass}`;
  const arrow = status === "low" ? "↑" : status === "high" ? "↓" : "✓";
  chip.textContent = `${guess} ${arrow}`;
  historyList.appendChild(chip);
}

function handleGuess(event) {
  event.preventDefault();
  if (gameOver) return;

  const guess = Number(guessInput.value);

  if (!Number.isInteger(guess) || guess < MIN_NUMBER || guess > MAX_NUMBER) {
    setFeedback(`Please enter a whole number between ${MIN_NUMBER} and ${MAX_NUMBER}.`, "secondary");
    guessInput.focus();
    return;
  }

  attempts += 1;
  attemptsCount.textContent = String(attempts);

  if (guess < secretNumber) {
    lowBound = Math.max(lowBound, guess + 1);
    updateRangeBar();
    addHistoryChip(guess, "low");
    setFeedback(`Too Low! Try a number higher than ${guess}.`, "warning");
  } else if (guess > secretNumber) {
    highBound = Math.min(highBound, guess - 1);
    updateRangeBar();
    addHistoryChip(guess, "high");
    setFeedback(`Too High! Try a number lower than ${guess}.`, "danger");
  } else {
    lowBound = secretNumber;
    highBound = secretNumber;
    rangeBar.style.width = "100%";
    addHistoryChip(guess, "correct");
    setFeedback(
      `Correct! You found ${secretNumber} in ${attempts} ${attempts === 1 ? "attempt" : "attempts"}.`,
      "success"
    );
    gameOver = true;
    guessInput.disabled = true;
    submitBtn.disabled = true;
    restartBtn.classList.remove("btn-outline-light");
    restartBtn.classList.add("btn-success");
  }

  guessInput.value = "";
  if (!gameOver) {
    guessInput.focus();
  }
}

function resetGame() {
  secretNumber = generateSecretNumber();
  attempts = 0;
  lowBound = MIN_NUMBER;
  highBound = MAX_NUMBER;
  gameOver = false;

  attemptsCount.textContent = "0";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  guessInput.value = "";
  historyList.innerHTML = '<span class="text-secondary small fst-italic">None yet</span>';
  restartBtn.className = "btn btn-outline-light";
  setFeedback("New game started! Make your first guess.", "secondary");
  updateRangeBar();
  guessInput.focus();
}

guessForm.addEventListener("submit", handleGuess);
restartBtn.addEventListener("click", resetGame);
updateRangeBar();