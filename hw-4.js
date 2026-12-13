// Задание 1
for (let i = 0; i < 2; i++) {
    console.log('Привет');
}

// Задание 2
for (let i = 0; i < 6; i++) {
    console.log(i);
}

// Задание 3
for (let i = 6; i < 23; i++) {
    console.log(i);
}

// Задание 4
const obj = {
    'Коля': '200', 
    'Вася': '300', 
    'Петя': '400',
};

for (let key in obj) {
    console.log(`${key} - salary ${obj[key]} долларов.`);
}

// Задание 5
let n = 1000;
let sum = 0;
while (n > 50) {
    n /= 2;
    sum++;
}
console.log(n, sum)

// Задание 6
for (let firstFr = 4; firstFr <= 31; firstFr += 7) {
    console.log(`Сегодня пятница, ${firstFr}-е число. Необходимо подготовить отчет.`)
}

// Дополнительное задание 1
let k = 100;
let iterations = 0;
while (k > 0) {
    k = k - 7;
    iterations++;
}
console.log(k, iterations)

// Дополнительное задание 2
const months = ['Januar', 'Februar', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'Octomber', 'November', 'December'];

for (let i = 0; i < months.length; i++) {
    console.log(`${months[i]} - ${i + 1}-й месяц года.`)
}

// Дополнительное задание 3
const book = {
    name: '451 degrees Fahrenheit',
    author: 'Ray Bradbury',
    yearOfPublication: '1953',
    genre: 'Sci-Fi'
}

for (let key in book) {
    console.log(`${key}: ${book[key]}`);
}

// Дополнительное задание 4
const numbers = [11, 13, 43, -50, 1, 6, 7, 57, 110, 0];
let result = numbers[0];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < result) {
        result = numbers[i]
    }
}

console.log(result);