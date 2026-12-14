// Задание 1
let minimal = (a, b) => {return a <= b ? a : b; };
console.log(minimal(4,8))

// Задание 2
function isEven(k) {
    if (k % 2 === 0) {
        return 'Число четное';
    } else {
        return 'Число нечетное';
    }
}

console.log(isEven(4))
console.log(isEven(7))

// Задание 3.1
let printSquare = n => console.log(n**2);
printSquare(4);

// Задание 3.2
let getSquare = m => m ** 2;
let result = getSquare(4)
console.log(result);

// Задание 4
function askAge (k) {
    k = prompt('Сколько Вам лет?');
    if (k < 0) {
        alert('Вы ввели неправильное значение')
    } else if (k >= 0 & k <= 12) {
        alert('Привет, друг!')
    } else if (k >= 13) {
        alert('Добро пожаловать!')
    }
}
askAge()

// Задание 5
function multiply(p,q) {
    if (isNaN(Number(p)) || isNaN(Number(q))) {
        return 'Одно или оба значения не являются числом';
    } else {
        return Number(p) * Number(q);
    }
}

console.log(multiply(4, 5));
console.log(multiply('Hi', 6));
console.log(multiply('Hi', 'Hello'))

// Задание 6
function getResult (w) {
    if (isNaN(Number(w))) {
        return 'Переданный параметр не является числом';
    } else {
        const z = w ** 3;
        return `${w} в кубе равняется ${z}`;
    }
}

let userNum = prompt('Загадайте число');
console.log(getResult(userNum));

let i = 0;
while (i <= 10) {
    console.log(getResult(i));
    i++;
}

// Задание 7
function getArea() {
    return Math.PI * this.radius ** 2;
}

function getPerimeter() {
    return 2 * Math.PI * this.radius;
}

const circle1 = {
    radius: 5,
    getArea: getArea,
    getPerimeter: getPerimeter
}

const circle2 = {
    radius: 4,
    getArea: getArea,
    getPerimeter: getPerimeter
}

console.log(circle1.getArea());
console.log(circle2.getArea());

console.log(circle1.getPerimeter());
circle2.getPerimeter();