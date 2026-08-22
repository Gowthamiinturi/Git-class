// ================================
// Quiz Questions
// ================================

const questions = [

    {
        question: "Which language is used to create the structure of a web page?",

        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],

        answer: "HTML"
    },

    {
        question: "Which language is used to style a web page?",

        options: [
            "HTML",
            "CSS",
            "Java",
            "Python"
        ],

        answer: "CSS"
    },

    {
        question: "Which language is used to add interactivity to a web page?",

        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],

        answer: "JavaScript"
    },

    {
        question: "Which keyword is used to declare a variable in JavaScript?",

        options: [
            "var",
            "define",
            "variable",
            "int"
        ],

        answer: "var"
    },

    {
        question: "Which symbol is commonly used for a single-line comment in JavaScript?",

        options: [
            "//",
            "#",
            "<!-- -->",
            "\\"
        ],

        answer: "//"
    }

];


// ================================
// Variables
// ================================

let currentQuestion = 0;

let score = 0;


// ================================
// Get HTML Elements
// ================================

const questionNumber =
    document.getElementById("question-number");

const questionText =
    document.getElementById("question");

const optionsContainer =
    document.getElementById("options");

const submitButton =
    document.getElementById("submit-btn");

const scoreText =
    document.getElementById("score");


// ================================
// Load Question
// ================================

function loadQuestion() {

    const question = questions[currentQuestion];

    // Display question number
    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    // Display question
    questionText.textContent =
        question.question;

    // Clear previous options
    optionsContainer.innerHTML = "";

    // Create options
    question.options.forEach(function(option) {

        const label = document.createElement("label");

        label.classList.add("option");

        label.innerHTML = `
            <input
                type="radio"
                name="answer"
                value="${option}"
            >

            <span>${option}</span>
        `;

        optionsContainer.appendChild(label);

    });

    // Update score
    scoreText.textContent =
        `Score: ${score} / ${questions.length}`;
}


// ================================
// Submit Answer
// ================================

submitButton.addEventListener("click", function() {

    // Find selected answer
    const selectedAnswer =
        document.querySelector(
            'input[name="answer"]:checked'
        );


    // If nothing selected
    if (!selectedAnswer) {

        alert("Please select an answer!");

        return;
    }


    // Get correct answer
    const correctAnswer =
        questions[currentQuestion].answer;


    // Check answer
    if (selectedAnswer.value === correctAnswer) {

        score++;

        alert("Correct Answer!");

    } else {

        alert(
            `Wrong Answer!\n\nCorrect answer: ${correctAnswer}`
        );

    }


    // Move to next question
    currentQuestion++;


    // Check if questions remain
    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

});


// ================================
// Show Final Result
// ================================

function showResult() {

    questionNumber.textContent =
        "Quiz Completed!";

    questionText.textContent =
        `Your final score is ${score} / ${questions.length}`;

    optionsContainer.innerHTML = "";

    scoreText.textContent =
        `Final Score: ${score} / ${questions.length}`;

    submitButton.textContent =
        "Restart Quiz";

}


// ================================
// Restart Quiz
// ================================

submitButton.addEventListener("click", function() {

    if (submitButton.textContent === "Restart Quiz") {

        currentQuestion = 0;

        score = 0;

        submitButton.textContent =
            "Submit Answer";

        loadQuestion();

    }

});


// ================================
// Start Quiz
// ================================

loadQuestion();