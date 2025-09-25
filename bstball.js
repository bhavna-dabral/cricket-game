let score = JSON.parse(localStorage.getItem("score")) || { wins: 0, losses: 0, ties: 0 };

function updateScore() {
  document.getElementById("score").textContent =
    `Wins: ${score.wins} | Losses: ${score.losses} | Ties: ${score.ties}`;
}

function updateProgressBar() {
  const total = score.wins + score.losses + score.ties;
  const winRate = total ? (score.wins / total) * 100 : 0;
  document.getElementById("progress-bar").style.width = winRate + "%";
}

// 🔊 Make a simple "beep" using Web Audio API
function playBeep(frequency, duration) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.start();
  setTimeout(() => {
    oscillator.stop();
    ctx.close();
  }, duration);
}

function highlightChoice(choice) {
  document.querySelectorAll(".choices img").forEach(img => img.classList.remove("selected"));
  document.querySelector(`img[alt="${choice}"]`).classList.add("selected");
}

function playGame(userChoice) {
  playBeep(400, 150); // click sound

  const choices = ["Bat", "Ball", "Stump"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  highlightChoice(userChoice);

  let result = "";
  if (userChoice === computerChoice) {
    result = "It's a tie!";
    score.ties++;
    playBeep(300, 200); // neutral tone
  } else if (
    (userChoice === "Bat" && computerChoice === "Ball") ||
    (userChoice === "Ball" && computerChoice === "Stump") ||
    (userChoice === "Stump" && computerChoice === "Bat")
  ) {
    result = "You won!";
    score.wins++;
    playBeep(800, 250); // higher pitch for win
  } else {
    result = "Computer won!";
    score.losses++;
    playBeep(200, 250); // lower pitch for loss
  }

  localStorage.setItem("score", JSON.stringify(score));

  document.getElementById("moves").textContent =
    `You chose: ${userChoice}, Computer chose: ${computerChoice}`;
  document.getElementById("outcome").textContent = result;
  updateScore();
  updateProgressBar();

  // Append history
  const li = document.createElement("li");
  li.textContent = `You: ${userChoice}, Computer: ${computerChoice} → ${result}`;
  document.getElementById("history-list").appendChild(li);
}

function resetGame() {
  score = { wins: 0, losses: 0, ties: 0 };
  localStorage.removeItem("score");

  document.getElementById("moves").textContent = "";
  document.getElementById("outcome").textContent = "";
  document.getElementById("history-list").innerHTML = "";

  updateScore();
  updateProgressBar();
}

// Initialize on page load
updateScore();
updateProgressBar();
