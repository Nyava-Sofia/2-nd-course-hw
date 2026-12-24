// Задание 1
const str = 'js';
console.log(str.toUpperCase());

// Задание 2
function returnMass(arr, str) {
    const strLower = str.toLowerCase();
    return arr.filter(item => item.toLowerCase().startsWith(strLower));
}

console.log(returnMass(['Собака', 'Кошка', 'Дельфин', 'Попугай'], 'де'));

console.log(returnMass(['Финансы', 'Кредит', 'Финансирование', 'Банк'], 'фин'));

// Задание 3
const num = Number(32.58884);

console.log(Math.floor(num));
console.log(Math.ceil(num));
console.log(Math.round(num));

// Задание 4
let numArr = [52, 53, 49, 77, 21, 32];

console.log(Math.min(...numArr));
console.log(Math.max(...numArr));

// Задание 5
function randMath() {
    console.log(Math.floor((Math.random()*10)) + 1);
}

randMath();

// Задание 6
function randArr(num) {
    let arrNum = [];
    for(let i = 0; i < (num / 2); i++) {
        arrNum = arrNum.concat(Math.floor((Math.random() * (num + 1))));
    }
    return arrNum;
}

randArr(10)

// Задание 7
function randDiap(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
}

randDiap(6, 10);

// Задание 8
let currentDate = new Date();
console.log(currentDate);

// Задание 9
console.log(+currentDate);
let days73 = 73 * 24 * 3600 * 1000;
let searchDate = +currentDate + days73;
let daysIn73 = new Date(searchDate);
console.log(daysIn73);

// Задание 10
function anotherTypeOfDate(date) {
    const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const dayOptions = { weekday: 'long' };

    const formattedDate = date.toLocaleDateString('ru-RU', dateOptions);
    const weekday = date.toLocaleDateString('ru-RU', dayOptions);
    const formattedTime = date.toLocaleTimeString('ru-RU');

    return `Дата: ${formattedDate} — это ${weekday}.\nВремя: ${formattedTime}`;
}

console.log(anotherTypeOfDate(new Date()));