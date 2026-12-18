
/*
====================================================
           JAVASCRIPT HIGHER-ORDER FUNCTION
====================================================

1. DEFINITION
--------------

A Higher-Order Function (HOF) is a function
that does at least one of the following:

1. Accepts another function as an argument.
2. Returns another function as its result.

A function can do both.


2. BASIC SYNTAX
----------------

// Accepting a function
function main(callback) {
    callback();
}

// Returning a function
function outer() {
    return function inner() {};
}


3. HOF ACCEPTING ANOTHER FUNCTION
----------------------------------
*/

function greet(callback) {
    console.log("Hello!");

    callback();
}

function welcome() {
    console.log("Welcome to JavaScript!");
}

greet(welcome);

// Output:
// Hello!
// Welcome to JavaScript!

// greet() is a Higher-Order Function.
// welcome() is the callback function.


/*
4. HOF WITH PARAMETERS
------------------------
*/

function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

function multiply(x, y) {
    return x * y;
}

console.log(calculate(10, 20, add));
console.log(calculate(10, 20, multiply));

// Output:
// 30
// 200


/*
5. HOF USING ANONYMOUS CALLBACK
--------------------------------
*/

function process(callback) {
    return callback(10, 5);
}

let result = process(function (a, b) {
    return a - b;
});

console.log(result);

// Output:
// 5


/*
6. HOF USING ARROW FUNCTION
-----------------------------
*/

const calculateTotal = (a, b, operation) => {
    return operation(a, b);
};

let answer = calculateTotal(10, 20, (x, y) => x + y);

console.log(answer);

// Output:
// 30


/*
7. HOF RETURNING ANOTHER FUNCTION
----------------------------------
A function can return another function.
*/

function outer() {
    return function inner() {
        console.log("Inner Function Executed");
    };
}

const resultFunction = outer();

resultFunction();

// Output:
// Inner Function Executed


/*
8. HOF WITH CLOSURE
---------------------
The returned inner function can access
variables from its outer function.
*/

function multiplier(factor) {
    return function (number) {
        return number * factor;
    };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(10));
console.log(triple(10));

// Output:
// 20
// 30


/*
9. BUILT-IN HIGHER-ORDER FUNCTION: forEach()
----------------------------------------------
forEach() accepts a callback and executes it
for every array element.
*/

let numbers = [10, 20, 30];

numbers.forEach(function (num) {
    console.log(num);
});

// Output:
// 10
// 20
// 30


/*
10. BUILT-IN HIGHER-ORDER FUNCTION: map()
-------------------------------------------
map() accepts a callback and returns
a new array containing transformed values.
*/

let values = [1, 2, 3, 4];

let doubled = values.map(num => num * 2);

console.log(doubled);

// Output:
// [2, 4, 6, 8]


/*
11. BUILT-IN HIGHER-ORDER FUNCTION: filter()
----------------------------------------------
filter() accepts a callback and returns
a new array containing matching elements.
*/

let marks = [30, 80, 45, 90, 25];

let passed = marks.filter(mark => mark >= 40);

console.log(passed);

// Output:
// [80, 45, 90]


/*
12. BUILT-IN HIGHER-ORDER FUNCTION: reduce()
-----------------------------------------------
reduce() uses a callback to combine array
elements into a single accumulated result.
*/

let prices = [100, 200, 300];

let total = prices.reduce((sum, price) => {
    return sum + price;
}, 0);

console.log(total);

// Output:
// 600


/*
13. HOF WITH setTimeout()
---------------------------
setTimeout() accepts a callback function
to execute after a specified delay.
*/

setTimeout(() => {
    console.log("Task Completed");
}, 1000);


/*
14. HOF WITH CUSTOM FUNCTION
------------------------------
Create a reusable function that accepts
different operations.
*/

function performOperation(numbers, operation) {
    let result = [];

    for (let num of numbers) {
        result.push(operation(num));
    }

    return result;
}

let data = [1, 2, 3, 4];

let squares = performOperation(data, num => num * num);
let cubes = performOperation(data, num => num * num * num);

console.log(squares);
console.log(cubes);

// Output:
// [1, 4, 9, 16]
// [1, 8, 27, 64]


/*
15. CALLBACK VS HIGHER-ORDER FUNCTION
---------------------------------------

Callback:
    A function passed as an argument.

Higher-Order Function:
    A function that accepts another function
    or returns another function.

Example:
*/

function main(callback) {
    callback();
}

function sayHello() {
    console.log("Hello");
}

main(sayHello);

// main() = Higher-Order Function
// sayHello() = Callback Function


/*
16. IMPORTANT PROPERTIES
-------------------------

1. Can accept functions as arguments.
2. Can return functions.
3. Helps create reusable code.
4. Supports functional programming.
5. Commonly used with array methods.
6. Can work with synchronous operations.
7. Can work with asynchronous operations.
8. Can be used to create closures.


17. INTERVIEW QUESTIONS
-------------------------

Q1. What is a Higher-Order Function?
    A function that accepts another function
    or returns another function.

Q2. Is map() a Higher-Order Function?
    Yes, because it accepts a callback.

Q3. Is filter() a Higher-Order Function?
    Yes.

Q4. Is every callback a Higher-Order Function?
    No. A callback is a function passed to
    another function. The receiving function
    is the Higher-Order Function.

Q5. Can a Higher-Order Function return a function?
    Yes.

Q6. What are the benefits of HOF?
    Code reusability, abstraction and
    functional programming.

Q7. What is the difference between callback
    and HOF?
    Callback is the passed function;
    HOF is the function accepting or returning it.

====================================================
                    END
====================================================
*/
