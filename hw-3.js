// Задание 1
let password = 'pass';
let userPass = prompt("Print password");
alert(password === userPass ? "Пароль введен верно" : "Пароль введен неправильно");

// Задание 2
let c = 0;
if (c > 0 && c < 10) {
    console.log('Верно')
} else {
    console.log('Неверно')
};

c = 10;
if (c > 0 && c < 10) {
    console.log('Верно')
} else {
    console.log('Неверно')
};

c = -3;
if (c > 0 && c < 10) {
    console.log('Верно')
} else {
    console.log('Неверно')
};

c = 2;
if (c > 0 && c < 10) {
    console.log('Верно')
} else {
    console.log('Неверно')
};

// Задание 3
let d = 13;
let e = 15;
if (d > 100 || e > 100) {
    console.log('Верно');
} else {
    console.log('Неверно')
};

d = 130;
e = 15;
if (d > 100 || e > 100) {
    console.log('Верно');
} else {
    console.log('Неверно')
};

// Задание 4
let a = '2';
let b = '3';
alert(Number(a) + Number(b));

// Задание 5
let monthNumber = 12;
switch (monthNumber) {
    case 1:
    case 2:
    case 12:
        console.log('Зима');
        break;
    case 3:
    case 4:
    case 5:
        console.log('Весна');
        break;
    case 6:
    case 7:
    case 8:
        console.log('Лето');
        break;
    case 9:
    case 10:
    case 11:
        console.log('Осень');
        break;
    case monthNumber > 13:
        break; 
    default:
        console.log('Вы ввели что-то не то');
}

// Дополнительное задание 1
let number = Number(prompt('Пожалуйста, введите любое число'));
if (isNaN(number)) {
    alert('Это не число')
} else if (number % 2 === 0) {
    alert('Число четное');
} else {
    alert('Число нечетное')
};

// Дополнительное задание 2

let clientOS = 0;

if (clientOS === 0) {
    console.log('Установите версию приложения для iOS по ссылке');
} else {
    console.log('Установите версию приложения для Android по ссылке');
}

// Дополнительное задание 3
clientOS = 0;
const clientDeviceYear = 2015;
let clientYear = 2012;

if (clientOS === 0 && clientYear < clientDeviceYear) {
    alert('Установите облегченную версию приложения для iOS по ссылке');
} else if (clientOS === 0) {
    alert('Установите версию приложения для iOS по ссылке')
} else if (clientYear < clientDeviceYear) {
    alert('Установите облегченную версию приложения для Android по ссылке');
} else {
    alert('Установите версию приложения для Android по ссылке')
};