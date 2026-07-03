let questions = [
    {
        question: "বাংলাদেশের রাজধানীর নাম কী?",
        option: ["চট্টগ্রাম", "ঢাকা", "খুলনা", "রাজশাহী"],
        answer: 1
    },
    {
        question: "বাংলাদেশের জাতীয় ফুল কোনটি?",
        option: ["গোলাপ", "শাপলা", "সূর্যমুখী", "জবা"],
        answer: 1
    },
    {
        question: "বাংলাদেশের জাতীয় পশু কোনটি?",
        option: ["বাঘ", "হাতি", "হরিণ", "সিংহ"],
        answer: 0
    },
    {
        question: "বাংলাদেশের স্বাধীনতা দিবস কবে?",
        option: ["১৬ ডিসেম্বর", "২১ ফেব্রুয়ারি", "২৬ মার্চ", "১৪ এপ্রিল"],
        answer: 2
    },
    {
        question: "বাংলাদেশের জাতীয় পাখি কোনটি?",
        option: ["দোয়েল", "কোকিল", "ময়না", "শালিক"],
        answer: 0
    },
    {
        question: "বাংলাদেশের সবচেয়ে দীর্ঘ নদী কোনটি?",
        option: ["পদ্মা", "মেঘনা", "যমুনা", "কর্ণফুলী"],
        answer: 2
    },
    {
        question: "বাংলাদেশের জাতীয় ফল কোনটি?",
        option: ["আম", "কাঁঠাল", "লিচু", "পেয়ারা"],
        answer: 1
    },
    {
        question: "বাংলাদেশের মুদ্রার নাম কী?",
        option: ["রুপি", "টাকা", "ডলার", "দিনার"],
        answer: 1
    },
    {
        question: "বাংলাদেশের বিজয় দিবস কবে?",
        option: ["২৬ মার্চ", "২১ ফেব্রুয়ারি", "১৬ ডিসেম্বর", "১৪ এপ্রিল"],
        answer: 2
    },
    {
        question: "বাংলাদেশের জাতীয় সংগীত কে রচনা করেছেন?",
        option: ["কাজী নজরুল ইসলাম", "জসীমউদ্দীন", "রবীন্দ্রনাথ ঠাকুর", "মাইকেল মধুসূদন দত্ত"],
        answer: 2
    },
    {
        question: "বাংলাদেশের বৃহত্তম সমুদ্র সৈকত কোনটি?",
        option: ["কুয়াকাটা", "পতেঙ্গা", "কক্সবাজার", "ইনানী"],
        answer: 2
    },
    {
        question: "বাংলাদেশের জাতীয় মাছ কোনটি?",
        option: ["ইলিশ", "রুই", "কাতলা", "বোয়াল"],
        answer: 0
    },
    {
        question: "বাংলাদেশের প্রথম রাষ্ট্রপতি কে ছিলেন?",
        option: ["শেখ মুজিবুর রহমান", "জিয়াউর রহমান", "সৈয়দ নজরুল ইসলাম", "আবু সাঈদ চৌধুরী"],
        answer: 0
    },
    {
        question: "বাংলাদেশের জাতীয় স্মৃতিসৌধ কোথায় অবস্থিত?",
        option: ["ঢাকা", "সাভার", "গাজীপুর", "কুমিল্লা"],
        answer: 1
    },
    {
        question: "বাংলাদেশে কয়টি বিভাগ রয়েছে?",
        option: ["৬", "৭", "৮", "৯"],
        answer: 2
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