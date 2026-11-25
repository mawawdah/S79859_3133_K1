// ==========================================
// QUIZ APPLICATION - LAB EXERCISE 6
// JavaScript Functionality
// ==========================================

// 1. QUESTIONS ARRAY
// Stores each question, answer options and correct answer.

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: "CSS"
    },
    {
        question: "Which tag is used to create a hyperlink?",
        options: ["<link>", "<href>", "<a>", "<url>"],
        answer: "<a>"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: "//"
    },
    {
        question: "Which method displays a message in the browser console?",
        options: ["print()", "console.log()", "display()", "show()"],
        answer: "console.log()"
    }
];

// 2. VARIABLES

let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer = null;
let answered = false;
let correctCount = 0;

// 3. GET HTML ELEMENTS

const startScreen = document.getElementById("start-screen");
const quizSection = document.getElementById("quiz-section");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("answer-options");
const feedback = document.getElementById("feedback");
const timerElement = document.getElementById("timer");
const timerBox = document.getElementById("timer-box");
const progressBar = document.getElementById("progress-bar");

// Show the total number of questions on the start screen.
document.getElementById("total-questions").textContent = questions.length;

// 4. SHUFFLE QUESTIONS
// Fisher-Yates algorithm randomly rearranges the questions.

function shuffleQuestions() {
    quizQuestions = [...questions];

    for (let i = quizQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [quizQuestions[i], quizQuestions[j]] =
            [quizQuestions[j], quizQuestions[i]];
    }
}

// 5. START QUIZ

function startQuiz() {
    clearInterval(timer);

    currentQuestion = 0;
    score = 0;
    correctCount = 0;

    shuffleQuestions();

    startScreen.hidden = true;
    resultScreen.hidden = true;
    quizSection.hidden = false;

    displayQuestion();
}

// 6. DISPLAY QUESTION

function displayQuestion() {
    answered = false;

    const questionData = quizQuestions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} OF ${quizQuestions.length}`;

    questionElement.textContent = questionData.question;

    feedback.textContent = "";
    feedback.className = "feedback";

    nextButton.disabled = true;
    nextButton.innerHTML =
        currentQuestion === quizQuestions.length - 1
            ? 'Finish Quiz <span aria-hidden="true">✓</span>'
            : 'Next Question <span aria-hidden="true">→</span>';

    document.getElementById("answered-hint").textContent =
        "Select one answer to continue.";

    // Update progress bar.
    const progress = (currentQuestion / quizQuestions.length) * 100;
    progressBar.style.width = progress + "%";

    // Clear previous answer options.
    optionsContainer.innerHTML = "";

    // Create answer buttons.
    const letters = ["A", "B", "C", "D"];

    questionData.options.forEach(function (option, index) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-btn";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = letters[index];

        const answerText = document.createElement("span");
        answerText.textContent = option;

        button.appendChild(letter);
        button.appendChild(answerText);

        button.addEventListener("click", function () {
            checkAnswer(option, button);
        });

        optionsContainer.appendChild(button);
    });

    startTimer();
}

// 7. START TIMER
// Each question has 15 seconds.

function startTimer() {
    clearInterval(timer);

    timeLeft = 15;
    timerElement.textContent = timeLeft;
    timerBox.classList.remove("warning");

    timer = setInterval(function () {
        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 5) {
            timerBox.classList.add("warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }
    }, 1000);
}

// 8. CHECK ANSWER
function checkAnswer(selectedAnswer, selectedButton) {
    if (answered) {
        return;
    }

    answered = true;
    clearInterval(timer);

    const correctAnswer = quizQuestions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score++;
        correctCount++;

        selectedButton.classList.add("correct");

        feedback.textContent = "Correct! Excellent work.";
        feedback.classList.add("success");
    } else {
        selectedButton.classList.add("incorrect");

        feedback.textContent =
            "Incorrect. The correct answer is: " + correctAnswer;

        feedback.classList.add("error");
    }

    disableOptions();
    nextButton.disabled = false;

    document.getElementById("answered-hint").textContent =
        "Your answer has been recorded.";
}

// 9. HANDLE TIME UP

function timeUp() {
    if (answered) {
        return;
    }

    answered = true;

    const correctAnswer = quizQuestions[currentQuestion].answer;

    feedback.textContent =
        "Time is up! Correct answer: " + correctAnswer;

    feedback.classList.add("error");

    disableOptions();
    nextButton.disabled = false;

    document.getElementById("answered-hint").textContent =
        "Time expired. Continue to the next question.";
}

// 10. DISABLE ANSWER OPTIONS

function disableOptions() {
    const buttons =
        document.querySelectorAll(".answer-btn");

    buttons.forEach(function (button) {
        button.disabled = true;

        const answerText = button.querySelector("span:last-child");

        if (answerText.textContent ===
            quizQuestions[currentQuestion].answer) {
            button.classList.add("correct");
        }
    });
}

// 11. NEXT QUESTION
function nextQuestion() {
    if (!answered) {
        feedback.textContent = "Please select an answer first.";
        feedback.className = "feedback error";
        return;
    }

    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        displayQuestion();
    } else {
        finishQuiz();
    }
}

// 12. FINISH QUIZ AND DISPLAY SCORE
function finishQuiz() {
    clearInterval(timer);
    quizSection.hidden = true;
    resultScreen.hidden = false;

    const totalQuestions = quizQuestions.length;
    const incorrectCount = totalQuestions - correctCount;
    const percentage = Math.round((score / totalQuestions) * 100);

    document.getElementById("final-score").textContent =
        score + "/" + totalQuestions;

    document.getElementById("correct-count").textContent =
        correctCount;

    document.getElementById("wrong-count").textContent =
        incorrectCount;

    document.getElementById("percentage").textContent =
        percentage + "%";

    const resultTitle = document.getElementById("result-title");
    const resultMessage = document.getElementById("result-message");
    const resultIcon = document.getElementById("result-icon");

    if (percentage === 100) {
        resultTitle.textContent = "Perfect Score!";
        resultMessage.textContent =
            "Amazing! You answered every question correctly.";
        resultIcon.textContent = "🏆";
    } else if (percentage >= 60) {
        resultTitle.textContent = "Well Done!";
        resultMessage.textContent =
            "Good job! Keep practising to improve your score.";
        resultIcon.textContent = "🎉";
    } else {
        resultTitle.textContent = "Keep Practising!";
        resultMessage.textContent =
            "Do not give up. Review the topics and try again.";
        resultIcon.textContent = "💪";
    }

    progressBar.style.width = "100%";
}

// 13. RESTART QUIZ
function restartQuiz() {
    startQuiz();
}

// 14. BUTTON EVENT LISTENERS
startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", restartQuiz);