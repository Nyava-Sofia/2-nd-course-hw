// Игра "Викторина"
function startQuiz() {

    // Массив вопросов и правильных ответов
    const quiz = [
        {
            question: "Какой цвет небо?",
            options: ["1. Красный", "2. Синий", "3. Зеленый"],
            correctAnswer: 2 // номер правильного ответа
        },
        {
            question: "Сколько дней в неделе?",
            options: ["1. Шесть", "2. Семь", "3. Восемь"],
            correctAnswer: 2
        },
        {
            question: "Сколько у человека пальцев на одной руке?",
            options: ["1. Четыре", "2. Пять", "3. Шесть"],
            correctAnswer: 2
        }
    ];

    // Счётчик ответов
    let correctAnswers = 0;
    const vars = [1, 2, 3];

    // Задаем вопросы
    for (let i = 0; i < quiz.length; i++) {
        const currQuest = quiz[i];
        const text = `${currQuest.question}\n${currQuest.options.join('\n')}`;
        let answer = prompt(text);

        // Если нажмет на кнопку "Отмена"
        if(answer === null) {
            alert('Ой! Похоже, Вы хотите сыграть в другую игру. Я только "за"!');
            return;
        }

        // Если решит сыграть
        answer = Number(answer);

        if (vars.includes(answer)) {
            if (answer === currQuest.correctAnswer) {
                correctAnswers++; // Добавляем балл за правильный ответ
            }
        } else {
            alert('Нет такого варианта ответа'); // если нет такого варианта
            i--; // Повторяем наш вопрос
        };
    }

    // Итоги игры
    alert(`Вы ответили правильно на ${correctAnswers} из ${quiz.length} вопросов!`)
}


// Игра "Угадай число"
function guessNum() {

    // Загадываем число от 1 до 100
    const myNum = Math.floor(Math.random() * 100) + 1;

    while (true) {
        // Предлагаем пользователю угадать 
        let k = prompt('Попробуй угадать число от 1 до 100');

        // Если нажмет на кнопку "Отмена"
        if(k === null) {
            alert('Ой! Похоже, Вы хотите сыграть в другую игру. Я только "за"!');
            return;
        }

        // Если решит сыграть
        k = Number(k);

        if (k === "" || isNaN(k) || k < 1 || k > 100) {
            alert('Мне кажется твой ответ странным... Давай еще попытку!');
        } else if (k === myNum) {
            alert (`Ты угадал число ${myNum}! Поздравляю!`);
            return;
        } else if (k < myNum) {
            alert ('Твоё число меньше загаданного, попробуй снова.');
        } else if (k > myNum) {
            alert ('Твоё число больше загаданного, попробуй снова.');
        }
    }
}


// Игра "Простая арифметика"
function simpleMath() {
    // Генерация задач
    const operators = ['+', '-', '*', '/'];
    const operator = operators[Math.floor(Math.random() * operators.length)];

    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    let corrAnsw;

    if (operator === '+') {
        corrAnsw = num1 + num2;
    } else if (operator === '-') {
        corrAnsw = num1 - num2;
    } else if (operator === '*') {
        corrAnsw = num1 * num2;
    } else {
        corrAnsw = Math.floor(Math.random() * 10) + 1;
        num1 = num2 * corrAnsw;
    }

    while (true) {
        // Запрос ответа 
        let answ = prompt(`Введите ответ на задачу: \n${num1} ${operator} ${num2}`);

        // Если нажмет на кнопку "Отмена"
        if(answ === null) {
            alert('Ой! Похоже, Вы хотите сыграть в другую игру. Я только "за"!');
            return;
        }

        answ = Number(answ);
        
        // Проверка и вывод результата
        if (answ === "" || isNaN(answ)) {
            alert('Мне кажется твой ответ странным... Попробуй снова!');
        } else if (answ === corrAnsw) {
            alert (`Твой ответ ${answ} - верный. Поздравляю!`);
            return
        } else {
            alert ('Ошибка! Попробуй еще раз. У тебя точно получится!')
        }
    }
}


// Игра "Переверни текст"
function reverseText() {
    let text = prompt('Введите текст, который требуется перевернуть:')

    // Если нажмет на кнопку "Отмена"
    if(text === null) {
        alert('Ой! Похоже, Вы хотите сыграть в другую игру. Я только "за"!');
        return;
    }

    // Если решит сыграть
    text = String(text);
    let reversedText = text.split('').reverse().join('');
    alert (`Мы перевернули. \nВаш текст: "${text}". \nРезультат: "${reversedText}".`)
}