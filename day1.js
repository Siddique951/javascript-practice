console.log("Hello, I am going to become a developer + Devops Engineer");

// Q1: naam aur umar

let name = "Siddique";
let age = 24;

let sentence1 = "My Name is " + name + " I am " + age;
console.log(sentence1);

let sentence2 = `My Name is ${name} I am ${age}`;
console.log(sentence2);

console.log("My Name is", name, "I am", age);


// Q2: add function


function add(a, b) {
    return a + b;
}
console.log(add(5, 10));
console.log(add(100, 250));


// Next: Q3 — Array + Loop

let fruits = ["Mango", "Banana", "Apple", "Grapes", "Orange"];
console.log(fruits[0]);
console.log(fruits.length);

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Q3: array ka total

let numbers = [10, 20, 30, 40, 50];
let total = 0;

for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
}

console.log(total)


// Q4: student object

let student = {
    name: "Sid",
    course: "AWS+Devops",
    skills: ["JavaScript", "React", "Linux", "Kubernetes"]
}

console.log(student.name);
console.log(student.course)
console.log(student.skills);
console.log(student.skills[0]);
console.log(`My name is ${student.name} I am Learning ${student.course}`)


// Q5: Even ya Odd 

function isEvenOrOdd(num) {

    return num % 2 === 0 ? "Even" : "Odd";
}
for (let i = 1; i <= 10; i++) {
    console.log(i, isEvenOrOdd(i));
}

// 2nd Way

function isEvenOrOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(isEvenOrOdd(5));