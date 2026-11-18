// Игра 'Угадай число'
function startGuessNumber() {

    const secretNumber = Math.floor(Math.random() * 100) + 1;

    let guess = Number(prompt('Угадай число от 1 до 100'));

    while (guess !== secretNumber) {
        if (isNaN(guess) || guess < 1 || guess > 100) {
            guess = Number(prompt('Введите число от 1 до 100'));
        } else if (guess < secretNumber) {
            guess = Number(prompt('Загаданное число больше. Попробуй ещё раз'));
        } else {
            guess = Number(prompt('Загаданное число меньше. Попробуй ещё раз'));
        }
    }

    alert(`Поздравляю! Ты угадал число ${secretNumber}`);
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

    const answer = Number(prompt(`Реши задачу: ${a} ${operation} ${b}`));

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
// Игра "Камень, ножницы, бумага"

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
 // Выводим выборы и результат
    alert(`Ты выбрал: ${user}\nКомпьютер выбрал: ${computer}\n${result}`);
}
document.getElementById('game-rps').addEventListener('click', function (event) {
    event.preventDefault();
    startRPS();
});