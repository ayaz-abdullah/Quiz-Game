let questions = [
  {
    question: "What is the capital city of France?",
    option: ["London", "Berlin", "Paris", "Madrid"],
    answer: 2
  },
  {
    question: "Which is the largest ocean on Earth?",
    option: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: 3
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    option: ["China", "Japan", "South Korea", "Thailand"],
    answer: 1
  },
  {
    question: "What is the tallest mountain in the world?",
    option: ["Mount Everest", "K2", "Kangchenjunga", "Lhotse"],
    answer: 0
  },
  {
    question: "Which is the longest river in the world?",
    option: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
    answer: 1
  },
  {
    question: "Which country has the largest population in the world?",
    option: ["United States", "Indonesia", "China", "India"],
    answer: 3
  },
  {
    question: "What is the smallest country in the world?",
    option: ["Monaco", "Malta", "Vatican City", "San Marino"],
    answer: 2
  },
  {
    option: ["Canberra", "Sydney", "Melbourne", "Brisbane"],
    question: "What is the capital of Australia?",
    answer: 0
  },
  {
    question: "Which desert is the largest hot desert in the world?",
    option: ["Gobi Desert", "Kalahari Desert", "Sahara Desert", "Arabian Desert"],
    answer: 2
  },
  {
    question: "In which continent is the Amazon Rainforest primarily located?",
    option: ["Africa", "Asia", "South America", "North America"],
    answer: 2
  },
  {
    question: "Which country is both a country and a continent?",
    option: ["Greenland", "Australia", "Iceland", "Madagascar"],
    answer: 1
  },
  {
    question: "What is the capital city of Canada?",
    option: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
    answer: 3
  },
  {
    question: "Which currency is used in the United Kingdom?",
    option: ["Euro", "Dollar", "Pound Sterling", "Yen"],
    answer: 2
  },
  {
    question: "Which European city is famous for its canals and gondolas?",
    option: ["Paris", "Venice", "Amsterdam", "Rome"],
    answer: 1
  },
  {
    question: "What is the coldest continent on Earth?",
    option: ["Antarctica", "Europe", "North America", "Asia"],
    answer: 0
  },
  {
    question: "Which country is famous for the ancient Pyramids of Giza?",
    option: ["Greece", "Italy", "Egypt", "Mexico"],
    answer: 2
  },
  {
    question: "What is the capital of Japan?",
    option: ["Kyoto", "Osaka", "Seoul", "Tokyo"],
    answer: 3
  },
  {
    question: "Which deep ocean trench is the deepest point on Earth?",
    option: ["Java Trench", "Mariana Trench", "Puerto Rico Trench", "Tonga Trench"],
    answer: 1
  },
  {
    question: "Which country shares the longest land border with the United States?",
    option: ["Mexico", "Canada", "Russia", "Cuba"],
    answer: 1
  },
  {
    question: "What is the capital city of Germany?",
    option: ["Vienna", "Berlin", "Munich", "Frankfurt"],
    answer: 1
  }
];

let questiontag = document.getElementById("question");
let option = document.querySelectorAll(".btn");
let next = document.getElementById("next");
let current = 0;

function loadquestion() {
    let question = questions[current];
    questiontag.innerHTML = question.question;
    option.forEach(btn => btn.disabled = false);
    option.forEach((el, ind) => {
        el.innerHTML = question.option[ind];
        el.style.background = "";
        el.style.color = "";
        el.onclick = () => chackanswer(ind);
    });
}

function chackanswer(ind) {
    let correctans = questions[current].answer;
    option.forEach(btn => btn.disabled = true);
    option.forEach((el, index) => {
        if(index === correctans) {
            el.style.background = "Green";
            el.style.color = "White";
        } else if(index === ind){
            el.style.background = "Red";
            el.style.color = "White";
        }
    })
    
}

next.onclick = () => {
    current++;
    if(current < questions.length) {
        loadquestion()
    }

}



loadquestion();
