// Task 1: Functions and Callback Functions
// 1. Create a multiply functio
function multiply(num1, num2) {
    return num1 * num2;
}
// 2. Create calculate function
function calculate(num1, num2, operation, callback) {
    let result = operation(num1, num2);
    if (callback) {
        callback(result);
    }
    return result;
}
// 3. Callback function
function displayResult(result) {
    console.log("Task 1 Result:", result);
}
// 4. Call calculate passing multiply
calculate(5, 4, multiply, displayResult);
// Task 2: Working with setTimeout and setInterval
// 1. setTimeout Example
function greetUser() {
    setTimeout(function() {
        console.log("Hello, User!");
    }, 3000);
}
// 2. setInterval Example
function countdown() {
    let count = 10;
    let timer = setInterval(function() {
        console.log(count);
        count--;
        if (count < 1) {
            clearInterval(timer);
            console.log("Time`s up!");
        }
    }, 1000);
}
// 3. Clear setInterval
function countdown() {
    let count = 10;
    let intervalId = setInterval(function() {
        console.log(count);
        count--;
        if (count < 6) {
            clearInterval(intervalId);
            console.log("Time`s up!");
        }
    }, 1000);
}
// 4. Clear setTimeout
let timerId = setTimeout(function() {
    console.log("This will be cleared!");
}, 5000);
clearTimeout(timerId);