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
