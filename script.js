let questions = [
    { q: "1,. Next number: 2,4,6,8 ?", options: ["9", "10", "11", "12"], answer: 1 },
    { q: "2. Odd one out?", options: ["Dog", "Cat", "Cow", "Car"], answer: 3 },
    { q: "3. 5 + 3 * 2 ?", options: ["16", "11", "10", "8"], answer: 1 }
];
let currentQuestion = 0;
let answers = [];
let score = 0;
let startBtn = document.getElementById("startBtn");
let backBtn = document.getElementById("backBtn");
let nextBtn = document.getElementById("nextBtn");
let restartBtn = document.getElementById("restartBtn");

startBtn.addEventListener("click", startQuiz);
backBtn.addEventListener("click", previousQuestion);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
    currentQuestion = 0;
    document.getElementById("start").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    showQuestion();
}
function showQuestion() {
    if (currentQuestion === 0) {
        backBtn.style.display = "none";
    } else {
        backBtn.style.display = "inline-block";
    }
    let q = questions[currentQuestion];
    document.getElementById("question").innerText = q.q;
    let optionsHTML = "";
    let selectedAnswer = answers[currentQuestion];
    for (let i = 0; i < q.options.length; i++) {
        let className = "option";
        if (selectedAnswer !== undefined) {
            if (i == q.answer) {
                className += " correct";
            }
            else if (i == selectedAnswer) {
                className += " wrong";
            }
        }
        optionsHTML += `
            <div class="${className}"
                 onclick="selectOption(${i})">
                 ${q.options[i]}
            </div>
        `;
    }
    document.getElementById("options").innerHTML = optionsHTML;
    document.getElementById("progress").innerText =
        `Question ${currentQuestion + 1} / ${questions.length}`;
}
function selectOption(index) {
    if (answers[currentQuestion] !== undefined) {
        return;
    }
    answers[currentQuestion] = index;
    showQuestion();
}
function nextQuestion() {
    if (answers[currentQuestion] === undefined) {
        alert("Please select an answer!");
        return;
    }
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
}
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}
function showResult() {
    score = 0;
    for (let i = 0; i < questions.length; i++) {
        if (answers[i] == questions[i].answer) {
            score++;
        }
    }
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("score").innerText =
        `Your Score: ${score} / ${questions.length}`;
}
function restartQuiz() {
    location.reload();
}