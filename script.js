// База данных вопросов и ответов
const quizData = [
    {
        question: "Модератор забанил чела в чате просто так, твоя реакция?",
        answers: [
            { text: "Разбанить? Нет, забанить модератора, забанить чела еще раз, удалить Twitch.", points: 0 },
            { text: "Абсолютно плевать, чатом больше — чатом меньше.", points: 1 },
            { text: "Сразу разбанить, извиниться и выдать компенсацию за моральный ущерб.", points: 2 }
        ]
    },
    {
        question: "На трансляции донатят 288 рублей с максимально душным и длинным вопросом про жизнь, твои действия..",
        answers: [
            { text: "Сказать, что автору пора найти работу и выключить звук доната.", points: 0 },
            { text: "Дослушать с каменным лицом, сказать 'понятно' и дальше смотреть МЖ.", points: 1 },
            { text: "Искренне задуматься, дать мудрый совет, поблагодарить за поддержку и донат.", points: 2 }
        ]
    },
    {
        question: "Ты открываешь ленту тиктока на стриме, а там сплошной кринж...",
        answers: [
            { text: "Разбить монитор, сломать клаву и оффнуть стрим.", points: 0 },
            { text: "Смотреть без эмоций. Граница между кринжем и смешнявкой давно стёрта.", points: 1 },
            { text: "Улыбнуться, сказать, что это мило и креативно.", points: 2 }
        ]
    },
    {
        question: "Какой формат стрима лучше?",
        answers: [
            { text: "Подрубить чат-рулетку и люта контрить каждого попавшегося.", points: 0 },
            { text: "По дефолту МЖ или ПГ.", points: 1 },
            { text: "Милый кукинг и позитивное общение с чатиком <333", points: 2 }
        ]
    },
    {
        question: "Зритель пишет в чате: 'Каша, ты лучший стример, спасибо за детство!'",
        answers: [
            { text: "Забанить за спам и токсичный позитив.", points: 0 },
            { text: "Сказать 'спс'.", points: 1 },
            { text: "Растрогаться, сказать спасибо и передать привет маме зрителя.", points: 2 }
        ]
    }
];

// Настройки результатов тестов (Картинки и Тексты)
// СЮДА МОЖНО ВПИСЫВАТЬ СВОИ ПУТИ К КАРТИНКАМ И ТЕКСТЫ
const resultsData = {
    superAngry: {
        title: "Чат в ужасе, модераторы обмочили штанишки",
        img: "img/super-angry.jpg", // Замени на свой путь к картинке
        desc: "Ты настолько злой, что твоя челюсть сжата намертво, автоматически моггая всех луксмаксеров в радиусе километра. Твой взгляд излучает тяжелый экзистенциальный токсин. Любая попытка написать тебе «привет» в чате расценивается как личное оскорбление и карается пермачом по IP.",
        color: "#de1a1a"
    },
    angry: {
        title: "Выгоревший Каша после марафона 2ух стримов подряд",
        img: "img/angry.jpg", // Замени на свой путь к картинке
        desc: "Комплименты кажутся подозрительными, а чужая радость — глупой. Ты общаешься исключительно сарказмом и готов спорить с любым челом, просто чтобы доказать, что его критическое мышление находится на нуле.",
        color: "#bdb067"
    },
    neutral: {
        title: "Нормис, неинтересно",
        img: "img/neutral.jpg", // Замени на свой путь к картинке
        desc: "Мои поздравления, ты — ходячая посредственность! Ты умудрился сбалансировать ровно посередине: ни жесткого трэша, ни зефирной милоты. Скучноооооо.",
        color: "#7b76e4"
    },
    good: {
        title: "Добрый каша, внезапный прилив человечности",
        img: "img/good.jpg", // Замени на свой путь к картинке
        desc: "Подозрительно позитивный настрой. Ты готов общаться с чатом, шутить почти без черного юмора и даже не ругать модеров (скорее всего, это временный эффект от хорошего сна или вкусной еды).",
        color: "#33cc66"
    },
    superGood: {
        title: "Вову подменили...10 ИЗ 10 ПО ШКАЛЕ НЯШНОСТИ!!!",
        img: "img/super-good.jpg", // Замени на свой путь к картинке
        desc: "Аномалия! Это выглядит как троллинг. Откуда в тебе столько любви к людям?",
        color: "#ff49b0"
    }
};

// ОПРЕДЕЛЕНИЕ ТЕКУЩЕЙ СТРАНИЦЫ И ЗАПУСК ЛОГИКИ
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("start-btn")) {
        initQuiz();
    } else if (document.getElementById("result-title")) {
        initResults();
    }
});

// ЛОГИКА СТРАНИЦЫ ТЕСТА (index.html)
function initQuiz() {
    const startScreen = document.getElementById("start-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const startBtn = document.getElementById("start-btn");
    const questionText = document.getElementById("question-text");
    const answersContainer = document.getElementById("answers-container");
    const currentQSpan = document.getElementById("current-q");
    const progressBar = document.getElementById("progress");

    let currentQuestionIndex = 0;
    let totalScore = 0;

    startBtn.addEventListener("click", () => {
        startScreen.classList.add("hidden");
        quizScreen.classList.remove("hidden");
        showQuestion();
    });

    function showQuestion() {
        // Очищаем старые ответы
        answersContainer.innerHTML = "";
        
        const currentQuestion = quizData[currentQuestionIndex];
        
        // Обновляем тексты и прогресс
        currentQSpan.innerText = currentQuestionIndex + 1;
        questionText.innerText = currentQuestion.question;
        progressBar.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;

        // Создаем кнопки ответов
        currentQuestion.answers.forEach(answer => {
            const button = document.createElement("button");
            button.innerText = answer.text;
            button.classList.add("answer-btn");
            button.addEventListener("click", () => selectAnswer(answer.points));
            answersContainer.appendChild(button);
        });
    }

    function selectAnswer(points) {
        totalScore += points;
        currentQuestionIndex++;

        if (currentQuestionIndex < quizData.length) {
            showQuestion();
        } else {
            // Сохраняем результат и переходим на страницу результатов
            localStorage.setItem("kussiaQuizScore", totalScore);
            window.location.href = "result.html";
        }
    }
}

// ЛОГИКА СТРАНИЦЫ РЕЗУЛЬТАТОВ (result.html)
function initResults() {
    const titleEl = document.getElementById("result-title");
    const imgEl = document.getElementById("result-img");
    const descEl = document.getElementById("result-desc");
    const restartBtn = document.getElementById("restart-btn");

    // Получаем баллы из localStorage (если их нет, ставим 0)
    const score = parseInt(localStorage.getItem("kussiaQuizScore")) || 0;
    let finalResult;

    // Проверка условий по баллам
    if (score === 0) {
        finalResult = resultsData.superAngry;
    } else if (score >= 1 && score <= 3) {
        finalResult = resultsData.angry;
    } else if (score >= 4 && score <= 6) {
        finalResult = resultsData.neutral;
    } else if (score >= 7 && score <= 9) {
        finalResult = resultsData.good;
    } else if (score === 10) {
        finalResult = resultsData.superGood;
    }

    // Выводим данные на страницу
    titleEl.innerText = finalResult.title;
    titleEl.style.color = finalResult.color;
    imgEl.src = finalResult.img;
    descEl.innerText = finalResult.desc;

    // Если картинка не найдена/не загрузилась, ставим красивую заглушку, чтобы код не ломался
    imgEl.onerror = () => {
        imgEl.src = "https://placeholder.co";
    };

    // Кнопка начать заново
    restartBtn.addEventListener("click", () => {
        localStorage.removeItem("kussiaQuizScore");
        window.location.href = "index.html";
    });
}
