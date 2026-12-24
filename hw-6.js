// Задание 1
let mass1 = [1, 5, 4, 10, 0, 3];
for (let i = 0; i < mass1.length; i++) {
    console.log(mass1[i]);
    if (mass1[i] === 10) {
        break;
    }
}

// Задание 2
const index = mass1.indexOf(4);
console.log(index);

// Задание 3
let mass2 = [1, 3, 5, 10, 20];
let joinedNums = mass2.join(" ");
console.log(joinedNums);

// Задание 4
const matrix = [];

for (let i = 0; i < 3; i++) {
    const innerArray = [];

    for (let j = 0; j < 3; j++) {
        innerArray.push(1);
    }

    matrix.push(innerArray);
}

console.log(matrix);

// Задание 5
const mass = [1, 1, 1];

for (let i = 0; i < 3; i++) {
    mass.push(2)
}

console.log(mass);

// Задание 6
let mass3 = [9, 8, 7, 'a', 6, 5];
mass3.sort();
mass3.pop();

console.log(mass3);

// Задание 7
let mass4 = [9, 8, 7, 6, 5];
let k = Number(prompt('Угадайте число'));
if (mass4.includes(k)) {
    alert('Угадал');
} else {
    alert('Не угадал');
};

// Задание 8
let string = 'abcdef'; 
let splitString = string.split("");
splitString.reverse();
string = splitString.join("");
console.log(string);

// Задание 9
let massive = [[1, 2, 3],[4, 5, 6]];
const flatMass = [];

for (let i = 0; i < massive.length; i++) {
    for (let j = 0; j < massive[i].length; j++) {
        flatMass.push(massive[i][j]);
    }
};

console.log(flatMass);

// Задание 10
let myMuss = [4, 6, 8, 1];

for (let i = 0; i < myMuss.length - 1; i++) {
    let sum = myMuss[i] + myMuss[i + 1];
    console.log(sum);
};

// Задание 11
const quadMass = array => array.map(item => item ** 2);
console.log(quadMass(myMuss));

// Задание 12
let words = ['apple', 'pear', 'banana', 'cabbage'];

function countLetters(arr) {
    let numLet = [];
    for (let i = 0; i < arr.length; i++) {
        numLet.push(arr[i].length);
    }
    return numLet;
}

console.log(countLetters(words));

// Задание 13
let nums = [5, 10, 0, -4, 20, -12, -15, 30, 50, - 1, 2];
function negArr (arr) {
    let negative = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            negative.push(arr[i])
        }
    }
    return negative
}

console.log(negArr(nums));

// Задание 14
let randMass = [];

for (let i = 0; i < 10; i++) {
    randMass.push(Math.floor(Math.random() * 11));
}

function getEvenArr (arr) {
    let even = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            even.push(arr[i])
        }
    }
    return even
}

console.log(randMass);
console.log(getEvenArr(randMass));

// Задание 15
let randMass2 = [];

for (let i = 0; i < 10; i++) {
    randMass2.push(Math.floor(Math.random() * 7));
}

function aver (arr) {
    let average = 0;
    const summary = arr.reduce((total, number) => total + number, 0);
    average = summary / arr.length;
    return average
}

console.log(randMass2);
console.log(aver(randMass2));