const questions = [
  { question: "Which planet is known as the 'Red Planet'?", option: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
  { question: "How many continents are there on Earth?", option: ["Five", "Six", "Seven", "Eight"], answer: 2 },
  { question: "What is the largest ocean in the world?", option: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], answer: 3 },
  { question: "Which organ pumps blood through the human body?", option: ["Lungs", "Liver", "Heart", "Stomach"], answer: 2 },
  { question: "What is the boiling point of water at sea level?", option: ["50°C", "80°C", "100°C", "120°C"], answer: 2 },
  { question: "How many legs does a spider have?", option: ["Six", "Eight", "Ten", "Twelve"], answer: 1 },
  { question: "Which is the largest planet in our Solar System?", option: ["Earth", "Mars", "Jupiter", "Neptune"], answer: 2 },
  { question: "What is the smallest country in the world by area?", option: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: 1 },
  { question: "Who painted the Mona Lisa?", option: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"], answer: 2 },
  { question: "What gas do plants take in from the air for photosynthesis?", option: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"], answer: 2 }
];

let current = 0;
let score = 0;

const questionEl = document.querySelector(".question");
const optionButtons = document.querySelectorAll(".option");
const nextBtn = document.querySelector(".btn");
const scoreElement = document.querySelector("#score");
const numofque = document.querySelector(".numofque");
const allque = document.querySelector(".allque");

allque.textContent = questions.length;

function loadQuestion() {
  nextBtn.disabled = true;
  numofque.textContent = current + 1;
  questionEl.textContent = questions[current].question;

  optionButtons.forEach((btn, ind) => {
    btn.style.display = "inline-block";
    btn.disabled = false;
    btn.classList.remove("correct", "wrong");
    btn.textContent = questions[current].option[ind];
    btn.onclick = () => {
      checkAnswer(ind);
      nextBtn.disabled = false;
    };
  });
}

function checkAnswer(ind) {
  const correctAns = questions[current].answer;
  if (ind === correctAns) {
    score++;
    scoreElement.textContent = "🏆 Score : " + score;
  }

  optionButtons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === correctAns) {
      btn.classList.add("correct");
    } else if (index === ind) {
      btn.classList.add("wrong");
    }
  });
}

function restartQuiz() {
  current = 0;
  score = 0;
  scoreElement.textContent = "🏆 Score : 0";
  nextBtn.textContent = "Next ➔";
  loadQuestion();
}

nextBtn.addEventListener("click", function () {
  if (nextBtn.textContent === "Try Again") {
    restartQuiz();
    return;
  }

  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    questionEl.innerHTML = `Quiz Completed!<h3>Your Score: ${score} Out of ${questions.length}</h3>`;
    optionButtons.forEach(btn => btn.style.display = "none");
    nextBtn.textContent = "Try Again";
  }
});

loadQuestion();
