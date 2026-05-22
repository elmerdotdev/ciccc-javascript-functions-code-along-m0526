const {
  charCount,
  removeSpaces,
  reverseString,
  isPalindrome2,
} = require('./lib');

const sayHello = function () {
  console.log('Hello world yo!');
};

sayHello();

//Function declaration
function sayGreeting() {
  console.log('Hello world again!');
}

sayGreeting();

// Arrow function
const sayGoodbye = () => {
  console.log('Bye bye!');
};

sayGoodbye();

function addNumbers() {
  let num1 = 10;
  let num2 = 5;
  let sum = num1 + num2;
  return sum;
}

const result = addNumbers(); // 15
console.log(result);

function subtract() {
  return 20 - 10; // 10
  console.log('HEY!!!!'); // this will not execute
}

console.log(subtract()); // 10

function checkWeather() {
  console.log('Checking weather...');
  let isRaining = true;
  if (isRaining) {
    return 'It is raining';
  } else {
    return 'It is not raining';
  }
}

const weatherStatus = checkWeather();
console.log(weatherStatus);

function welcome(firstName, country, city) {
  console.log(`Welcome to ${city}, ${firstName} of ${country}!`);
}

welcome('Fern', 'Brazil', 'Vancouver');
welcome('Miru', 'Japan', 'Burnaby');
welcome('Kazi', 'Japan', 'Richmond');

function add(num1, num2) {
  console.log(`Adding ${num1} and ${num2}...`);
  return num1 + num2;
}

console.log(add(10, 5));
console.log(add(20, 30));
console.log(add(4, 3));

function calculate(operator, num1, num2, canCalculate) {
  if (!canCalculate) {
    return 'Calculate not allowed';
  }

  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      return num1 / num2;
    default:
      return 'Invalid operator!';
  }
}

const calcSum = calculate('+', 5, 2, true);
const calcDiff = calculate('-', 5, 2, false);
const calcProd = calculate('*', 5, 2, false);
const calcQuot = calculate('/', 4, 2, true);

console.log(calcSum);
console.log(calcDiff);
console.log(calcProd);
console.log(calcQuot);

function login(username, password) {
  if (!username) {
    return 'Username is missing!';
  }

  if (!password) {
    return 'Password is missing!';
  }

  const accessUsername = 'admin';
  const accessPassword = 'abc123';

  if (username !== accessUsername || password !== accessPassword) {
    return 'Username or password is incorrect!';
  }

  return 'You have logged in successfully!';
}

console.log(login('john', 'abc123')); // error
console.log(login('admin')); // error
console.log(login()); // error
console.log(login('admin', 'abc123')); // works

function introduce(name, numberOfTimes, cb) {
  console.log(`Welcome ${name}`); // 1
  const message = cb(numberOfTimes); // 2
  console.log(message); // 4
  console.log('Nice to meet you'); // 5
}

function repeat(times) {
  let message = '';
  for (let i = 0; i < times; i++) {
    message += 'Hello! '; // 3
  }
  return message;
}

introduce('John', 3, repeat);

const addition = (num1, num2) => num1 + num2;

const subtraction = (num1, num2) => num1 - num2;

const multiplication = (num1, num2) => num1 * num2;

function solve(num1, num2, callbackFn) {
  if (!num1 || !num2) {
    return 'Missing num1 or num2';
  }
  console.log('Calculating...');
  const res = callbackFn(num1, num2);
  return res;
}

console.log(solve(5, 10, addition)); // 15
console.log(solve(50, 10, subtraction)); // 40
console.log(solve(3, 2, multiplication)); // 6

const sayHi = () => 'Hi!';

console.log(sayHi());

// Function declaration
function checkTodayWeather(isSunny) {
  if (isSunny) {
    return 'It is sunny!';
  } else {
    return 'It is not sunny!';
  }
}

// Arrow function with ternary operator
const checkTodayWeather2 = (isSunny) =>
  isSunny ? 'It is sunny' : 'It is not sunny';

console.log(checkTodayWeather2(true));
console.log(checkTodayWeather2(false));

function checkAge(age) {
  if (age > 60) {
    return 'You are a senior citizen!';
  } else if (age > 40) {
    return 'You are an adult!';
  } else if (age >= 18) {
    return 'You are a young adult!';
  } else {
    return 'You are a kiddo!';
  }
}

const checkAge2 = (age) =>
  age > 60
    ? 'You are a senior citizen!'
    : age > 40
      ? 'You are an adult!'
      : age >= 18
        ? 'You are a young adult!'
        : 'You are a kiddo!';

console.log(checkAge(16)); // You are a kiddo!
console.log(checkAge(22)); // You are a young adult!
console.log(checkAge(50)); // You are an adult!

function sayIntro(name, times, callbackFn) {
  const message = callbackFn(name, times);
  return `Hi I'm ${message}!`;
}

const output = sayIntro('Sae', 3, function (n, t) {
  let message = '';
  for (let i = 0; i < t; i++) {
    message += n;
  }
  return message;
});

console.log(output);

const sayMorning = () => {
  console.log('Good morning!');
};

sayMorning();

console.log(charCount('Hello WORLD!')); // 11
console.log(removeSpaces('Hello World!')); // HelloWorld
console.log(reverseString('Delicious apple')); // elppe suoicileD
console.log(isPalindrome2('RacECar')); // true
console.log(isPalindrome2('appLe')); // false

let x = 1;

function addTwo() {
  x = 10;
  x = x + 2;
  return x;
}

console.log(addTwo()); // 12
x = x + 1;
console.log(x); // 13

function saySomething() {
  console.log('Something...');
}

for (let i = 0; i < 5; i++) {
  saySomething();
}
