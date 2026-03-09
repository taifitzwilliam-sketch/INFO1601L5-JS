// -------------------- Variables, Assignment & Operators --------------------
let radius = 7;
const pi = 3.14;
let area = radius * radius * pi;
console.log("Area of circle:", area);

// -------------------- Primitive Data Types --------------------
let num1 = 0.1341; // float
let num2 = 2344;   // integer
let num3 = 1.2e+3; // scientific notation
let num4 = Infinity;
let num5 = 0b1000111; // binary
let num6 = 0xFFF;     // hexadecimal
let num7 = 9007199254740991n; // BigInt

// -------------------- Strings --------------------
let str1 = "Hello World";
let str2 = 'Hello World';
let str3 = `Hello World`; // template literal
console.log(str1, str2, str3);

// -------------------- Template Literals --------------------
let name = "bob";
let age = 24;
console.log(typeof(name)); // string
console.log(typeof(age));  // number
console.log(`Hello my name is ${name}, I'm ${age} years old`);
console.log(`I was born in ${2020 - age}`);

// -------------------- Comparison & Type Coercion --------------------
console.log('1' == 1);       // true
console.log(1 == true);      // true
console.log("false" == false); // false
console.log("false" == true);  // false

// Hard comparison
console.log('1' === 1);      // false
console.log(1 === true);     // false
console.log("true" === true);// false

// -------------------- If Statements --------------------
let grade = 67;
if (grade < 50) {
  console.log('Failed');
} else {
  console.log('Passed');
}

// -------------------- Loops --------------------
let num = 0;
while (num < 10) {
  console.log(num);
  num++;
}

for (let i = 0; i < 10; i++) {
  console.log(i);
}

// -------------------- FizzBuzz --------------------
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log('fizzbuzz');
  } else if (i % 3 === 0) {
    console.log('fizz');
  } else if (i % 5 === 0) {
    console.log('buzz');
  } else {
    console.log(i);
  }
}

// -------------------- Date & Math --------------------
let nowTimestamp = Date.now();
console.log("Unix Timestamp:", nowTimestamp);

let now = new Date(nowTimestamp);
let date = new Date(2019, 11, 17, 3, 24, 0);
console.log(date.toLocaleDateString("en-US"));
console.log(`${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()}`);

let difference = now - date;
let daysBetween = difference * 1.15741e-8;
console.log("Days between:", daysBetween);

console.log(Math.sqrt(9));
console.log(Math.pow(2, 3));
console.log(Math.floor(12.3453));
console.log(Math.ceil(12.3453));
console.log(Math.abs(-34));
console.log(Math.random());

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}
console.log(randInt(1, 10));

// -------------------- Functions --------------------
function hello() {
  console.log("hello");
}
hello();

function add(a, b = 10) {
  return a + b;
}
console.log(add(5, 11));
console.log(add(2));

// -------------------- Callback Functions --------------------
function happyPrint(string) {
  console.log(":) " + string);
}
function sadPrint(string) {
  console.log(":( " + string);
}
function addWithCallback(a, b, callback) {
  let ans = a + b;
  callback(ans);
}
addWithCallback(5, 10, happyPrint);
addWithCallback(11, 12, sadPrint);

// -------------------- setInterval --------------------
function printDate() {
  console.log(new Date().toLocaleTimeString());
}
// Uncomment to run
// setInterval(printDate, 1000);

// -------------------- Arrays --------------------
let arr = [1, 2, 3, 4, 5, 6, 7];
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
for (let item of arr) {
  console.log(item);
}

// Array Methods
let arr2 = [-5, 16, 33, 42, 103, 344];
console.log(arr2.includes(-5));
arr2.push(11);
console.log(arr2);
let lastItem = arr2.pop();
console.log(lastItem, arr2);
arr2.unshift(22);
console.log(arr2);
let firstItem = arr2.shift();
console.log(firstItem, arr2);
let reversed = arr2.reverse();
console.log(reversed);
console.log(arr2.join('-'));

// Callback-based Array Methods
let arr3 = [12, 33, 4, 5, -4, 8, 19, 25];
function double(num) { return num * 2; }
let doubledArr = arr3.map(double);
console.log(doubledArr);

function isOdd(num) { return num % 2 !== 0; }
let odds = arr3.filter(isOdd);
console.log(odds);

function has5Factor(num) { return num % 5 === 0; }
let hasFiveFactor = arr3.some(has5Factor);
console.log(hasFiveFactor);

function intCompare(a, b) { return a - b; }
let ascending = arr3.sort(intCompare);
console.log(ascending);

// -------------------- Object Literals --------------------
function createPerson(name, height, weight) {
  return { name: name, height: height, weight: weight };
}
function calcBMI(weight, height) {
  return weight / (height * height);
}
function avgBMI(people) {
  let sum = 0;
  for (let person of people) {
    sum += calcBMI(person.weight, person.height);
  }
  return sum / people.length;
}
let people = [
  createPerson("Sally", 60, 2.5),
  createPerson("Ben", 81, 3),
  createPerson("Shelly", 50, 1.7)
];
console.log("Average BMI:", avgBMI(people));

// Student objects
let bob = {
  fname: "bob",
  lname: "smith",
  age: 18,
  height: 6,
  transcript: [
    { course: 'INFO 1603', grades: [89, 34, 67] },
    { course: 'INFO 1601', grades: [89, 34, 67] }
  ]
};
let sally = {
  fname: "sally",
  lname: "smith",
  age: 18,
  height: 6,
  transcript: [
    { course: 'INFO 1601', grades: [100, 89, 79] }
  ]
};
let paul = {
  fname: "paul",
  lname: "smith",
  age: 18,
  height: 6,
  transcript: [
    { course: 'INFO 1600', grades: [89, 34, 67] }
  ]
};
const students = [bob, sally, paul];

// Functions for transcript
function getAverageGrade(student, course) {
  let courseObj = student.transcript.find(c => c.course === course);
  if (!courseObj) return -1;
  let sum = courseObj.grades.reduce((a, b) => a + b, 0);
  return sum / courseObj.grades.length;
}

function getAssignmentMark(student, course, num) {
  let courseObj = student.transcript.find(c => c.course === course);
  if (!courseObj) return -1;
  return courseObj.grades[num - 1] || -1;
}

function averageAssessment(students, courseName, assignment) {
  let sum = 0, count = 0;
  for (let student of students) {
    let mark = getAssignmentMark(student, courseName, assignment);
    if (mark !== -1) {
      sum += mark;
      count++;
    }
  }
  return count > 0 ? sum / count : -1;
}

console.log(getAverageGrade(bob, 'INFO 1601'));
console.log(getAssignmentMark(sally, 'INFO 1601', 2));
console.log(averageAssessment(students, 'INFO 1601', 2));
