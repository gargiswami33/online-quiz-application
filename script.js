const questions = [
    {
        question: "What is the capital of India?",
        answers: [
            { text: "Mumbai", correct: false },
            { text: "New Delhi", correct: true },
            { text: "Kolkata", correct: false },
            { text: "Chennai", correct: false }
        ]
    },

    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Jupiter", correct: false },
            { text: "Mars", correct: true },
            { text: "Venus", correct: false }
        ]
    },

    {
        question: "Who is known as the Father of the Nation in India?",
        answers: [
            { text: "Jawaharlal Nehru", correct: false },
            { text: "Mahatma Gandhi", correct: true },
            { text: "Subhas Chandra Bose", correct: false },
            { text: "Bhagat Singh", correct: false }
        ]
    },

    {
        question: "Which is the largest ocean in the world?",
        answers: [
            { text: "Indian Ocean", correct: false },
            { text: "Atlantic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Arctic Ocean", correct: false }
        ]
    },

    {
        question: "How many continents are there in the world?",
        answers: [
            { text: "Five", correct: false },
            { text: "Six", correct: false },
            { text: "Seven", correct: true },
            { text: "Eight", correct: false }
        ]
    }
];
let currentQuestionIndex = 0;

let selectedAnswers = Array(questions.length).fill(null);

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");
const feedback = document.getElementById("feedback");
const result = document.getElementById("result");
const restartButton = document.getElementById("restart-btn");

function showQuestion() {

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerText = currentQuestion.question;

    answerButtons.innerHTML = "";

    currentQuestion.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.innerText = answer.text;
        button.classList.add("answer-btn");

        if (selectedAnswers[currentQuestionIndex] !== null) {

            button.disabled = true;

            if (answer.correct) {
                button.style.backgroundColor = "#b7f7c1";
            }

            if (selectedAnswers[currentQuestionIndex] === index && !answer.correct) {
                button.style.backgroundColor = "#ffb3b3";
            }

        }

        button.addEventListener("click", function() {
            selectAnswer(index);
        });

        answerButtons.appendChild(button);

    });

    if (selectedAnswers[currentQuestionIndex] !== null) {

        let selected = currentQuestion.answers[selectedAnswers[currentQuestionIndex]];

        if (selected.correct) {
            feedback.innerText = "Correct Answer!";
        } else {
            feedback.innerText = "Incorrect Answer!";
        }

    } else {
        feedback.innerText = "";
    }

    prevButton.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === questions.length - 1) {
        nextButton.innerText = "Finish Quiz";
    } else {
        nextButton.innerText = "Next";
    }

}

function selectAnswer(index) {

    selectedAnswers[currentQuestionIndex] = index;

    showQuestion();

}

nextButton.addEventListener("click", function() {

    if (selectedAnswers[currentQuestionIndex] === null) {
        feedback.innerText = "Please select an answer first!";
        return;
    }

    if (currentQuestionIndex < questions.length - 1) {

        currentQuestionIndex++;

        showQuestion();

    } else {

        showResult();

    }

});

prevButton.addEventListener("click", function() {

    if (currentQuestionIndex > 0) {

        currentQuestionIndex--;

        showQuestion();

    }

});

function showResult() {

    let score = 0;

    questions.forEach((question, index) => {

        if (question.answers[selectedAnswers[index]].correct) {
            score++;
        }

    });

    document.getElementById("quiz").style.display = "none";

    result.innerText = "Your Score: " + score + " / " + questions.length;

    restartButton.style.display = "block";

}

restartButton.addEventListener("click", function() {

    currentQuestionIndex = 0;

    selectedAnswers = Array(questions.length).fill(null);

    result.innerText = "";

    restartButton.style.display = "none";

    document.getElementById("quiz").style.display = "block";

    showQuestion();

});

restartButton.style.display = "none";

showQuestion();
