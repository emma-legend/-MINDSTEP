
// ==========================================
// MINDSTEP - INTERACTIVE LEARNING PLATFORM
// ==========================================

// PROGRESS TRACKING
let answered = 0;
let correct = 0;
let practiceCompleted = 0;

function updateProgress() {
    document.getElementById("answeredCount").textContent = answered;
    document.getElementById("correctCount").textContent = correct;
    document.getElementById("practiceCount").textContent = practiceCompleted;
}

// ==========================================
// 1. KNOWLEDGE CHECK
// ==========================================

const questions = [
    {
        question: "Which word is the verb?",
        options: ["Beautiful", "Run", "School"],
        answer: 1,
        explanation: "'Run' is a verb because it describes an action."
    },
    {
        question: "Which word is a noun?",
        options: ["Quickly", "Happy", "Teacher"],
        answer: 2,
        explanation: "'Teacher' is a noun because it names a person."
    },
    {
        question: "Which word is an adjective?",
        options: ["Beautiful", "Jump", "Slowly"],
        answer: 0,
        explanation: "'Beautiful' is an adjective because it describes something."
    }
];

let currentQuestion = 0;
let questionAnswered = false;

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestion = document.getElementById("nextQuestion");

function showQuestion() {
    const question = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    questionText.textContent = question.question;
    answerOptions.innerHTML = "";
    quizFeedback.textContent = "Select an answer to begin.";

    questionAnswered = false;

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = option;
        button.dataset.answer = index;

        button.addEventListener("click", () => {
            if (questionAnswered) return;

            questionAnswered = true;
            answered++;

            if (index === question.answer) {
                correct++;
                quizFeedback.textContent =
                    "Correct! " + question.explanation;
            } else {
                quizFeedback.textContent =
                    "Not quite. " + question.explanation;
            }

            answerOptions.querySelectorAll("button").forEach(btn => {
                btn.disabled = true;
            });

            updateProgress();
        });

        answerOptions.appendChild(button);
    });

    nextQuestion.textContent =
        currentQuestion === questions.length - 1
            ? "Restart Quiz →"
            : "Next question →";
}

nextQuestion.addEventListener("click", () => {
    if (currentQuestion === questions.length - 1) {
        currentQuestion = 0;
        answered = 0;
        correct = 0;
        updateProgress();
    } else {
        currentQuestion++;
    }

    showQuestion();
});

// ==========================================
// 2. MISTAKE DETECTIVE
// ==========================================

const detectiveSection = document.getElementById("mistake-detective");
const detectiveFeedback = document.getElementById("detectiveFeedback");

if (detectiveSection) {
    const sentenceA = detectiveSection.querySelectorAll(".example-sentence")[0];
    const sentenceB = detectiveSection.querySelectorAll(".example-sentence")[1];

    detectiveSection.querySelectorAll(".detective-answer").forEach(button => {
        button.addEventListener("click", () => {
            const isCorrect = button.dataset.correct === "true";

            if (button.textContent.trim() === "Sentence A") {
                detectiveFeedback.textContent =
                    "You selected: " + sentenceA.textContent +
                    " This sentence is incorrect. With 'she', use 'goes', not 'go'.";
            } else {
                detectiveFeedback.textContent =
                    "You selected: " + sentenceB.textContent +
                    " Correct! 'She goes' is grammatically correct because we add -es to the verb with 'she' in the simple present tense.";
            }

            // Highlight the selected sentence
            sentenceA.style.borderLeft =
                button.textContent.trim() === "Sentence A"
                    ? "4px solid #F2B66D"
                    : "4px solid #18A999";

            sentenceB.style.borderLeft =
                button.textContent.trim() === "Sentence B"
                    ? "4px solid #18A999"
                    : "4px solid #F2B66D";
        });
    });
}

// ==========================================
// 3. PRACTICE ZONE
// ==========================================

const practiceSection = document.getElementById("practice-zone");

if (practiceSection) {
    const practicePanel = practiceSection.querySelector(".feature-panel");
    const practiceSentence = practicePanel.querySelector("p");
    const practiceFeedback = document.getElementById("practiceFeedback");
    const practiceButtons = document.querySelectorAll("#practiceOptions button");

    const originalSentence = "They _____ playing football.";
    let practiceCounted = false;

    practiceButtons.forEach(button => {
        button.addEventListener("click", () => {
            const chosenWord = button.textContent.trim();

            // Change the actual sentence
            practiceSentence.textContent =
                `They ${chosenWord} playing football.`;

            // Explain the result
            if (chosenWord === "are") {
                practiceFeedback.textContent =
                    "Correct! 'They are playing football.' We use 'are' with 'they'. Well done!";

                if (!practiceCounted) {
                    practiceCompleted++;
                    practiceCounted = true;
                    updateProgress();
                }
            } else {
                practiceFeedback.textContent =
                    `You chose '${chosenWord}'. Read the sentence again: ` +
                    `They ${chosenWord} playing football. ` +
                    "The correct helping verb with 'they' is 'are'.";
            }
        });
    });
}

// ==========================================
// 4. INITIALIZE PLATFORM
// ==========================================

showQuestion();
updateProgress();

console.log("MINDSTEP is ready!");
