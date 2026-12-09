const questions = [
  {
    question: "Which planet is known as the 'Red Planet'?",
    option: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    question: "How many continents are there on Earth?",
    option: ["Five", "Six", "Seven", "Eight"],
    answer: 2
  },
  {
    question: "What is the largest ocean in the world?",
    option: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: 3
  },
  {
    question: "Which organ pumps blood through the human body?",
    option: ["Lungs", "Liver", "Heart", "Stomach"],
    answer: 2
  },
  {
    question: "What is the boiling point of water at sea level?",
    option: ["50°C", "80°C", "100°C", "120°C"],
    answer: 2
  },
  {
    question: "How many legs does a spider have?",
    option: ["Six", "Eight", "Ten", "Twelve"],
    answer: 1
  },
  {
    question: "Which is the largest planet in our Solar System?",
    option: ["Earth", "Mars", "Jupiter", "Neptune"],
    answer: 2
  },
  {
    question: "What is the smallest country in the world by area?",
    option: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
    answer: 1
  },
  {
    question: "Who painted the Mona Lisa?",
    option: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    answer: 2
  },
  {
    question: "What gas do plants take in from the air for photosynthesis?",
    option: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"],
    answer: 2
  }
];

let current = 0;
let score = 0;

const question = document.querySelector(".question");
const optionButtons = document.querySelectorAll(".option");
const nextBtn = document.querySelector(".btn");
const scoreElement = document.querySelector("#score")
const numofque = document.querySelector(".numofque")
const allque = document.querySelector(".allque")

allque.innerHTML = questions.length
function loadQuestion() {
  nextBtn.disabled = true
  question.innerHTML = questions[current].question;
  
  optionButtons.forEach((btn, ind) => {
    btn.innerHTML = questions[current].option[ind];
    btn.onclick = () => {
      chackanswer(ind)
      nextBtn.disabled = false
    }
  });
}

function chackanswer(ind) {
  let correctAns = questions[current].answer;
  if (ind === correctAns) {
    score++;
    scoreElement.textContent = "🏆 Score : " + score;
  }

  optionButtons.forEach(btn => btn.disabled = true);
  optionButtons.forEach((btn, index) => {
    if (index === correctAns) {
      btn.style.background = "rgb(0, 128, 0, 0.2)";
      btn.style.border = "2px solid green";
    } else if (index === ind) {
      btn.style.background = "rgb(255, 0, 0, 0.2)";
      btn.style.border = "2px solid red";
    }
  });
}


nextBtn.addEventListener("click", function () {
  current++;
  optionButtons.forEach(btn => {
    btn.disabled = false;
    btn.style.background = "";
    btn.style.border = ""
  });
  if (current < questions.length) {
    numofque.innerHTML = current+1;
    loadQuestion();
  } else {
    question.innerHTML = "Quiz Completed!";
    let h3 = document.createElement("h3");
    question.appendChild(h3)
    h3.innerHTML = `Your Score: ${score} Our of ${questions.length}`
    optionButtons.forEach(btn => btn.style.display = "none");
    nextBtn.innerHTML = "Try Again";
    nextBtn.onclick = () => {
      location.reload();
    }
  }
});


loadQuestion()


loadquestion();
