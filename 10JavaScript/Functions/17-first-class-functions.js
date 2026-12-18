
/*
=================================================
18. FIRST-CLASS FUNCTIONS
=================================================

Definition:

In JavaScript, functions are First-Class Citizens.

This means functions can be treated like values.

=================================================
1. FUNCTION STORED IN A VARIABLE
=================================================
*/

const greet = function () {
    console.log("Hello Abhiraj");
};

greet();

// Output:
// Hello Abhiraj


/*
=================================================
2. FUNCTION ASSIGNED TO ANOTHER VARIABLE
=================================================
*/

function sayHello() {
    console.log("Hello JavaScript");
}

const message = sayHello;

message();

// Output:
// Hello JavaScript

// Both variables reference the same function.
// No function execution happens during assignment.


/*
=================================================
3. FUNCTION PASSED AS AN ARGUMENT
=================================================
*/

function greetUser(callback) {

    console.log("Welcome!");

    callback();
}

function sayWelcome() {
    console.log("Welcome to JavaScript");
}

greetUser(sayWelcome);

// Output:
// Welcome!
// Welcome to JavaScript

// A function passed as an argument
// is called a Callback Function.


/*
=================================================
4. FUNCTION RETURNED FROM ANOTHER FUNCTION
=================================================
*/

function outer() {

    return function () {
        console.log("Inner Function");
    };
}

const result = outer();

result();

// Output:
// Inner Function


/*
=================================================
5. FUNCTION STORED IN AN ARRAY
=================================================
*/

const operations = [

    function (a, b) {
        return a + b;
    },

    function (a, b) {
        return a - b;
    },

    function (a, b) {
        return a * b;
    }

];

console.log(operations[0](10, 5));
console.log(operations[1](10, 5));
console.log(operations[2](10, 5));

// Output:
// 15
// 5
// 50


/*
=================================================
6. FUNCTION STORED IN AN OBJECT
=================================================
*/

const calculator = {

    add: function (a, b) {
        return a + b;
    },

    subtract: function (a, b) {
        return a - b;
    },

    multiply: function (a, b) {
        return a * b;
    }

};

console.log(calculator.add(10, 5));
console.log(calculator.subtract(10, 5));
console.log(calculator.multiply(10, 5));

// Output:
// 15
// 5
// 50


/*
=================================================
7. FUNCTION USED WITH MAP()
=================================================
*/

const numbers = [1, 2, 3, 4];

function square(num) {
    return num * num;
}

const resultArray = numbers.map(square);

console.log(resultArray);

// Output:
// [1, 4, 9, 16]

// The square function is passed as an argument.


/*
=================================================
8. FUNCTION RETURNED WITH CLOSURE
=================================================
*/

function multiplier(factor) {

    return function (num) {
        return num * factor;
    };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));

// Output:
// 10
// 15


/*
=================================================
9. FUNCTION AS A VARIABLE VALUE
=================================================
*/

function addition(a, b) {
    return a + b;
}

let operation = addition;

console.log(operation(20, 30));

// Output:
// 50


/*
=================================================
IMPORTANT POINTS
=================================================

1. Functions are treated as values in JavaScript.
2. Functions can be assigned to variables.
3. Functions can be passed as arguments.
4. Functions can be returned from other functions.
5. Functions can be stored in arrays.
6. Functions can be stored in objects.
7. Functions are First-Class Citizens.

=================================================
IMPORTANT DIFFERENCE
=================================================

FIRST-CLASS FUNCTION:

A language feature that allows functions
to be treated like values.

HIGHER-ORDER FUNCTION:

A function that accepts another function
as an argument or returns a function.

CALLBACK FUNCTION:

A function passed as an argument to another function.

=================================================
INTERVIEW QUESTIONS
=================================================

Q1. What are First-Class Functions?

Ans: Functions that can be treated like ordinary values.

Q2. Are functions First-Class Citizens in JavaScript?

Ans: Yes.

Q3. Can functions be stored in variables?

Ans: Yes.

Q4. Can functions be passed as arguments?

Ans: Yes.

Q5. Can functions be returned from other functions?

Ans: Yes.

Q6. What is the difference between First-Class
    and Higher-Order Functions?

Ans:
First-Class is a language capability.
Higher-Order is a function that uses this capability
by accepting or returning other functions.

=================================================
END OF TOPIC
=================================================
*/
