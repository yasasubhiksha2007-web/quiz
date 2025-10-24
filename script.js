// Questions array
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Tech Machine Learning", correct: false },
      { text: "Hyper Transfer Mode Line", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Mars", correct: true },
      { text: "Venus", correct: false },
      { text: "Jupiter", correct: false },
      { text: "Mercury", correct: false }
    ]
  },
  {
    question: "Who developed the C programming language?",
    answers: [
      { text: "Dennis Ritchie", correct: true },
      { text: "James Gosling", correct: false },
      { text: "Bjarne Stroustrup", correct: false },
      { text: "Guido van Rossum", correct: false }
    ]
  },
  {
    question: "What year was Java released?",
    answers: [
      { text: "1995", correct: true },
      { text: "2001", correct: false },
      { text: "1989", correct: false },
      { text: "1990", correct: false }
    ]
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Python", correct: false },
      { text: "HTML", correct: true },
      { text: "C++", correct: false },
      { text: "Java", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(answer, button));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(answer, button) {
  const correct = answer.correct;
  const allButtons = answerButtons.children;

  // Disable all buttons
  for (let btn of allButtons) {
    btn.disabled = true;
  }

  if (correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionElement.innerText = '🎉 You scored ${score} out of ${questions.length}!';
  nextButton.innerText = "Play Again";
  nextButton.style.display = "block";
  nextButton.onclick = startQuiz;
}

startQuiz();