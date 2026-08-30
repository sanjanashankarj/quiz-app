const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            "HTML",
            "CSS",
            "Java",
            "Python"
        ],
        correct: 1
    },
    {
        question: "Which language is used to make web pages interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    },
    {
        question: "What does CPU stand for?",
        answers: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Computer Processing User"
        ],
        correct: 0
    },
    {
        question: "Which data structure uses FIFO?",
        answers: [
            "Stack",
            "Queue",
            "Tree",
            "Graph"
        ],
        correct: 1
    },
    {
        question: "Which language is known as a programming language?",
        answers: [
            "HTML",
            "CSS",
            "Python",
            "XML"
        ],
        correct: 2
    },
    {
        question: "What does SQL stand for?",
        answers: [
            "Structured Query Language",
            "Simple Question Language",
            "System Query Logic",
            "Structured Question List"
        ],
        correct: 0
    },
    {
        question: "Which data structure follows LIFO?",
        answers: [
            "Queue",
            "Stack",
            "Array",
            "Linked List"
        ],
        correct: 1
    },
    {
        question: "Which symbol is used for a comment in JavaScript?",
        answers: [
            "//",
            "#",
            "<!--",
            "**"
        ],
        correct: 0
    },
    {
        question: "Which one is an operating system?",
        answers: [
            "Python",
            "Windows",
            "HTML",
            "MySQL"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer");
const nextButton = document.getElementById("next-btn");
const result = document.getElementById("result");
const quiz = document.getElementById("quiz");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

function showQuestion() {
    let q = questions[currentQuestion];

    questionElement.textContent = q.question;

    q.answers.forEach((answer, index) => {
        answerButtons[index].textContent = answer;
        answerButtons[index].style.background = "white";
        answerButtons[index].disabled = false;

        answerButtons[index].onclick = function() {
            if (index === q.correct) {
                score++;
                this.style.background = "lightgreen";
            } else {
                this.style.background = "lightcoral";
            }

            answerButtons.forEach(button => button.disabled = true);
        };
    });
}

nextButton.onclick = function() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        quiz.style.display = "none";
        result.style.display = "block";
        scoreElement.textContent = score + " / " + questions.length;
    }
};

restartButton.onclick = function() {
    currentQuestion = 0;
    score = 0;
    quiz.style.display = "block";
    result.style.display = "none";
    showQuestion();
};

showQuestion();
