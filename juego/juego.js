document.addEventListener("DOMContentLoaded", () => {

const questions = [
  {
    question: "¿Quién dirigió 'El Padrino'?",
    answers: ["Francis Ford Coppola", "Steven Spielberg", "Martin Scorsese", "Stanley Kubrick"],
    correct: 0
  },
  {
    question: "¿En qué año se estrenó 'Casablanca'?",
    answers: ["1939", "1950", "1942", "1961"],
    correct: 2
  },
  {
    question: "¿Qué película contiene la frase 'Here’s looking at you, kid'?",
    answers: ["Lo que el viento se llevó", "Ciudadano Kane", "Casablanca", "Psicosis"],
    correct: 2
  },
  {
    question: "¿Quién protagonizó 'Taxi Driver'?",
    answers: ["Robert De Niro", "Al Pacino", "Jack Nicholson", "Marlon Brando"],
    correct: 0
  },
  {
    question: "¿Quién dirigió la película 'Psicosis'?",
    answers: ["Orson Welles", "Billy Wilder", "John Ford", "Alfred Hitchcock"],
    correct: 3
  }
];

let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = 15;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const timerEl = document.getElementById("timer");

const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");

function startGame() {
  clearInterval(timer);

  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  currentQuestion = 0;
  score = 0;

  restartBtn.classList.add("hidden");
  nextBtn.classList.add("hidden");

  loadQuestion();
}

function loadQuestion() {
  resetState();
  startTimer();

  let q = questions[currentQuestion];
  questionEl.textContent = q.question;

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index));
    answersEl.appendChild(button);
  });
}

function selectAnswer(index) {
  clearInterval(timer);

  const correctIndex = questions[currentQuestion].correct;
  const buttons = answersEl.querySelectorAll("button");

  buttons.forEach((btn, i) => {
    if (i === correctIndex) btn.classList.add("correct");
    if (i === index && i !== correctIndex) btn.classList.add("incorrect");
    btn.disabled = true;
  });

  if (index === correctIndex) {
    score++;
    feedbackEl.textContent = "✅ ¡Correcto!";
  } else {
    feedbackEl.textContent = "❌ Incorrecto.";
  }

  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    endGame();
  }
}

function endGame() {
  clearInterval(timer);

  questionEl.textContent = `Juego terminado. Puntaje: ${score}/${questions.length}`;
  answersEl.innerHTML = "";

  if (score === questions.length) {
    feedbackEl.innerHTML = "🎉 ¡Ganaste un 20% de descuento!";
  } else {
    feedbackEl.innerHTML = "Seguí practicando para obtener el descuento 🎬";
  }

  nextBtn.classList.add("hidden");
  restartBtn.classList.remove("hidden");
}

function resetState() {
  clearInterval(timer);
  answersEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");
}

function startTimer() {
  clearInterval(timer);

  timeLeft = 15;
  timerEl.textContent = "Tiempo: " + timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = "Tiempo: " + timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      gameOver();
    }
  }, 1000);
}

function gameOver() {
  clearInterval(timer);

  questionEl.textContent = "⏰ ¡Se terminó el tiempo!";
  answersEl.innerHTML = "";
  feedbackEl.innerHTML = "Perdiste el juego.";

  nextBtn.classList.add("hidden");
  restartBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startGame);
startBtn.addEventListener("click", startGame);

});