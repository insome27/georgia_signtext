// Переменные для хранения состояния игры
let currentQuestionIndex = 0;
let score = 0;
let questions = [];
let selectedAnswer = null;

// Функция для перемешивания массива (алгоритм Фишера-Йейтса)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Генерация вопросов
function generateQuestions() {
    // Берем все вопросы и перемешиваем
    const shuffledQuestions = shuffleArray(theoryQuestions);
    
    // Берем только первые 30 вопросов для теста
    const selectedQuestions = shuffledQuestions.slice(0, 30);
    
    // Для каждого вопроса создаем структуру с перемешанными ответами
    questions = selectedQuestions.map(q => {
        // Правильный ответ
        const correctAnswer = q.correct;
        
        // Неправильные ответы
        const wrongAnswers = q.wrong;
        
        // Объединяем и перемешиваем все ответы
        const allAnswers = shuffleArray([correctAnswer, ...wrongAnswers]);
        
        return {
            question: q.question,
            correctAnswer: correctAnswer,
            answers: allAnswers,
            category: q.category
        };
    });
}

// Запуск теста
function startQuiz() {
    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('quizScreen').style.display = 'block';
    
    currentQuestionIndex = 0;
    score = 0;
    generateQuestions();
    showQuestion();
}

// Показать текущий вопрос
function showQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }
    
    const question = questions[currentQuestionIndex];
    selectedAnswer = null;
    
    // Обновляем прогресс
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('questionCounter').textContent = 
        `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`;
    
    // Показываем текст вопроса
    document.getElementById('questionText').textContent = question.question;
    
    // Показываем варианты ответов
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => selectAnswer(answer, button);
        answersContainer.appendChild(button);
    });
    
    // Скрываем кнопку "Следующий вопрос"
    document.getElementById('nextBtn').style.display = 'none';
}

// Выбор ответа
function selectAnswer(answer, button) {
    if (selectedAnswer !== null) return; // Ответ уже выбран
    
    selectedAnswer = answer;
    const question = questions[currentQuestionIndex];
    const isCorrect = answer === question.correctAnswer;
    
    // Отключаем все кнопки
    const allButtons = document.querySelectorAll('.answer-btn');
    allButtons.forEach(btn => {
        btn.disabled = true;
        
        // Подсвечиваем правильный ответ зеленым
        if (btn.textContent === question.correctAnswer) {
            btn.classList.add('correct');
        }
    });
    
    // Если ответ неправильный, подсвечиваем красным
    if (!isCorrect) {
        button.classList.add('incorrect');
    } else {
        score++;
    }
    
    // Показываем кнопку "Следующий вопрос"
    document.getElementById('nextBtn').style.display = 'block';
}

// Следующий вопрос
function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

// Показать результаты
function showResults() {
    document.getElementById('quizScreen').style.display = 'none';
    document.getElementById('resultsScreen').style.display = 'block';
    
    const totalQuestions = questions.length;
    const correctAnswers = score;
    const incorrectAnswers = totalQuestions - score;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    // Сообщение в зависимости от результата
    let message = '';
    if (percentage >= 90) {
        message = 'Отлично! Вы превосходно знаете теорию ПДД! 🏆';
    } else if (percentage >= 70) {
        message = 'Хорошо! Но есть куда расти. 👍';
    } else if (percentage >= 50) {
        message = 'Неплохо, но стоит повторить материал. 📚';
    } else {
        message = 'Нужно больше практики. Не сдавайтесь! 💪';
    }
    
    document.getElementById('finalScore').textContent = `${score} / ${totalQuestions}`;
    document.getElementById('scoreMessage').textContent = message;
    document.getElementById('totalQuestions').textContent = totalQuestions;
    document.getElementById('correctAnswers').textContent = correctAnswers;
    document.getElementById('incorrectAnswers').textContent = incorrectAnswers;
    document.getElementById('successRate').textContent = percentage + '%';
}

// Перезапуск теста
function restartQuiz() {
    document.getElementById('resultsScreen').style.display = 'none';
    document.getElementById('startScreen').style.display = 'block';
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    console.log('Приложение загружено. Всего вопросов:', theoryQuestions.length);
});
