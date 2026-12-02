function smoothScrollTo(targetId) {
    const target = document.getElementById(targetId);

    if (!target) {
        return;
    }

    const startY = window.scrollY;
    const targetY = startY + target.getBoundingClientRect().top;
    const duration = 800;
    const startTime = performance.now();

    function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const easing = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        window.scrollTo(0, startY + (targetY - startY) * easing);

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

// Игра 'Угадай число'
function startGuessNumber() {
    const secretNumber = Math.floor(Math.random() * 100) + 1;

    let guess = prompt('Угадай число от 1 до 100');

    while (guess !== null && Number(guess) !== secretNumber) {
        const guessedNumber = Number(guess);

        if (isNaN(guessedNumber) || guessedNumber < 1 || guessedNumber > 100) {
            guess = prompt('Введите число от 1 до 100');
        } else if (guessedNumber < secretNumber) {
            guess = prompt('Загаданное число больше. Попробуй ещё раз');
        } else {
            guess = prompt('Загаданное число меньше. Попробуй ещё раз');
        }
    }

    if (guess !== null) {
        alert(`Поздравляю! Ты угадал число ${secretNumber}`);
    }
}

// Игра 'Простая арифметика'
function startMath() {
    const operations = ['+', '-', '*', '/'];
    const operation = operations[Math.floor(Math.random() * operations.length)];

    let a;
    let b;
    let correctAnswer;

    if (operation === '+') {
        a = Math.floor(Math.random() * 50) + 1;
        b = Math.floor(Math.random() * 50) + 1;
        correctAnswer = a + b;
    } else if (operation === '-') {
        a = Math.floor(Math.random() * 50) + 1;
        b = Math.floor(Math.random() * 50) + 1;
        correctAnswer = a - b;
    } else if (operation === '*') {
        a = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        correctAnswer = a * b;
    } else {
        b = Math.floor(Math.random() * 9) + 2;
        correctAnswer = Math.floor(Math.random() * 10) + 1;
        a = b * correctAnswer;
    }

    const answerInput = prompt(`Реши задачу: ${a} ${operation} ${b}`);

    if (answerInput === null) {
        return; // пользователь вышел из игры
    }

    const answer = Number(answerInput);

    if (answer === correctAnswer) {
        alert('Верно! Отличная работа');
    } else {
        alert(`Ошибка. Правильный ответ: ${correctAnswer}`);
    }
}

// Игра 'Переверни текст'
function startReverse() {
    const text = prompt('Введите текст, который нужно перевернуть');

    if (text === null) {
        return;
    }

    const reversed = text.split('').reverse().join('');
    alert(reversed);
}

// Игра 'Камень, ножницы, бумага'
function startRPS() {
    const choices = ['камень', 'ножницы', 'бумага'];
    const userChoice = prompt('Твой ход: камень, ножницы или бумага?');

    if (userChoice === null) {
        return;
    }

    const user = userChoice.toLowerCase().trim();

    if (!choices.includes(user)) {
        alert('Такого варианта нет. Введи: камень, ножницы или бумага');
        return;
    }

    const computer = choices[Math.floor(Math.random() * choices.length)];

    // Определяем победителя
    let result;

    if (user === computer) {
        result = 'Ничья!';
    } else if (
        (user === 'камень' && computer === 'ножницы') ||
        (user === 'ножницы' && computer === 'бумага') ||
        (user === 'бумага' && computer === 'камень')
    ) {
        result = 'Ты победил!';
    } else {
        result = 'Компьютер победил :(';
    }

    alert(`Ты выбрал: ${user}\nКомпьютер выбрал: ${computer}\n${result}`);
}

// Простая викторина
const quiz = [
    {
        question: 'Какой цвет небо?',
        options: ['1. Красный', '2. Синий', '3. Зеленый'],
        correctAnswer: 2
    },
    {
        question: 'Сколько дней в неделе?',
        options: ['1. Шесть', '2. Семь', '3. Восемь'],
        correctAnswer: 2
    },
    {
        question: 'Сколько у человека пальцев на одной руке?',
        options: ['1. Четыре', '2. Пять', '3. Шесть'],
        correctAnswer: 2
    }
];

// Запуск викторины
function startQuiz() {
    let correctCount = 0;

    for (let i = 0; i < quiz.length; i++) {
        const message = `${quiz[i].question}\n${quiz[i].options.join('\n')}`;
        const answer = prompt(message);

        if (answer === null) {
            return; 
        }

        if (Number(answer) === quiz[i].correctAnswer) {
            correctCount++;
        }
    }

    alert(`Вы ответили правильно на ${correctCount} из ${quiz.length} вопросов!`);
}

// Игра 'Генератор случайных цветов'
function startColors() {
    const randomColor = '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');

    document.body.style.backgroundColor = randomColor;
    document.querySelector('.mini-games').style.backgroundColor = randomColor;
}


const gameCards = document.querySelectorAll('.game-card');

gameCards.forEach(function (card) {
    card.addEventListener('click', function (event) {
        event.preventDefault();
        smoothScrollTo(card.getAttribute('href').slice(1));
    });
});

// Кнопка «Поехали!» — плавный скролл к мини-играм
document.querySelector('.welcome__link').addEventListener('click', function (event) {
    event.preventDefault();
    smoothScrollTo('mini-games');
});

// Обработчики запуска игр
document.getElementById('game-guess').addEventListener('click', function (event) {
    event.preventDefault();
    startGuessNumber();
});

document.getElementById('game-math').addEventListener('click', function (event) {
    event.preventDefault();
    startMath();
});

document.getElementById('game-reverse').addEventListener('click', function (event) {
    event.preventDefault();
    startReverse();
});

document.getElementById('game-rps').addEventListener('click', function (event) {
    event.preventDefault();
    startRPS();
});

document.getElementById('game-quiz').addEventListener('click', function (event) {
    event.preventDefault();
    startQuiz();
});

document.getElementById('game-colors').addEventListener('click', function (event) {
    event.preventDefault();
    startColors();
});