let questions = [];
let currentQuestionIndex = 0;
let score = 0;

async function fetchQuestions() {

    try {
        const apiUrl = 'https://opentdb.com/api.php?amount=10&category=9&type=multiple';

        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Failed to fetch questions');
        }
        const data = await response.json();

        questions = data.results;
        displayQuestions();
    } catch {
        console.error('Failed to fetch questions. Please try again.');
    }

}

fetchQuestions();

function displayQuestions() {
    const currentQuestion = questions[currentQuestionIndex];

    const answers = shuffleArray([
        currentQuestion.correct_answer,
        ...currentQuestion.incorrect_answers
    ]);

    let questionHtml = '';

    questionHtml += `
    <div class="info">
            <h2>Simple Quiz</h2>
            <hr>
            <div class="ques">${currentQuestion.question}</div>

            <div class="options js-options">
                ${answers.map(answer => `<button data-answer="${answer}">${answer}</button>`).join('')}
            </div>

            <button class="next-btn">Next</button>
        </div>
    `

    document.querySelector('.js-container').
        innerHTML = questionHtml;

    selectAnswer();
    nextQuestion();
};

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

function selectAnswer() {
    const currentQuestion = questions[currentQuestionIndex];

    const answerButton = document.querySelectorAll('.js-options button')
    answerButton.forEach((answer) => {
        answer.addEventListener('click', (event) => {
            const option = event.target.dataset.answer;

            answerButton.forEach((button) => {
                button.disabled = true;

                if (button.dataset.answer === currentQuestion.correct_answer) {
                    button.classList.add('correct');
                }
            });


            if (option === currentQuestion.correct_answer) {
                score++;
            } else {
                event.target.classList.add('wrong');
            }
        });
    });
};


function nextQuestion() {
    document.querySelector('.next-btn').
        addEventListener('click', () => {
            if (currentQuestionIndex < questions.length - 1) {
                currentQuestionIndex++;
                displayQuestions();
            } else {
                showResult();
            }
        });
};

function showResult() {

    let resultHtml = '';

    resultHtml += `
    <div class="result">
            <h2>Quiz Completed!</h2>

            <p class="result-message">Great job! Here is your result.</p>

            <div class="score">
                <span class="score-number">${score}</span>
                <span class="score-divider">/</span>
                <span class="total-questions">${questions.length}</span>
            </div>

            <p class="score-text">Your Score</p>

            <button class="restart-btn">Restart Quiz</button>
        </div>
    `

    document.querySelector('.js-container').
        innerHTML = resultHtml;

    restartQuiz();
};

function restartQuiz() {
    document.querySelector('.restart-btn').
        addEventListener('click', () => {
            currentQuestionIndex = 0;
            score = 0;
            fetchQuestions();
        });
}