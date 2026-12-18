
/*
====================================================
               JAVASCRIPT ANONYMOUS FUNCTION
====================================================

1. DEFINITION
--------------

An Anonymous Function is a function without a name.

It is commonly used when we need a function
temporarily or pass a function as an argument
to another function.


2. SYNTAX
----------

function () {
    // Function body
};


3. ANONYMOUS FUNCTION WITH VARIABLE
------------------------------------
*/

const greet = function () {
    console.log("Hello Abhiraj!");
};

greet();

// Output:
// Hello Abhiraj!


/*
4. ANONYMOUS FUNCTION WITH PARAMETERS
---------------------------------------
*/

const add = function (a, b) {
    console.log(a + b);
};

add(10, 20);

// Output:
// 30


/*
5. ANONYMOUS FUNCTION WITH RETURN
-----------------------------------
*/

const multiply = function (a, b) {
    return a * b;
};

let result = multiply(5, 4);

console.log(result);

// Output:
// 20


/*
6. ANONYMOUS FUNCTION AS CALLBACK
-----------------------------------
An anonymous function can be passed directly
as an argument to another function.
*/

function calculate(a, b, operation) {
    return operation(a, b);
}

let answer = calculate(20, 10, function (x, y) {
    return x - y;
});

console.log(answer);

// Output:
// 10


/*
7. ANONYMOUS FUNCTION WITH setTimeout()
-----------------------------------------
setTimeout() executes a function after a delay.
*/

setTimeout(function () {
    console.log("Executed after 2 seconds");
}, 2000);


/*
8. ANONYMOUS FUNCTION WITH ARRAY METHODS
------------------------------------------
Anonymous functions are frequently used with
map(), filter(), and forEach().
*/

let numbers = [1, 2, 3, 4, 5];

// forEach()
numbers.forEach(function (num) {
    console.log(num);
});

// Output:
// 1
// 2
// 3
// 4
// 5


// map()
let doubled = numbers.map(function (num) {
    return num * 2;
});

console.log(doubled);

// Output:
// [2, 4, 6, 8, 10]


// filter()
let evenNumbers = numbers.filter(function (num) {
    return num % 2 === 0;
});

console.log(evenNumbers);

// Output:
// [2, 4]


/*
9. ANONYMOUS FUNCTION IN EVENT HANDLING
-----------------------------------------
Example for browser JavaScript.
*/

// document.querySelector("button").addEventListener(
//     "click",
//     function () {
//         console.log("Button clicked!");
//     }
// );


/*
10. ANONYMOUS FUNCTION AS IIFE
--------------------------------
An anonymous function can execute immediately
when wrapped in parentheses and followed by ().
*/

(function () {
    console.log("I execute immediately!");
})();

// Output:
// I execute immediately!


/*
11. IMPORTANT PROPERTIES
-------------------------

1. Does not have an explicit function name.
2. Can be assigned to a variable.
3. Can accept parameters.
4. Can return values.
5. Can be passed as a callback.
6. Commonly used with array methods.
7. Can be used with setTimeout().
8. Can be used in event handling.
9. Can be used to create an IIFE.
10. Cannot be called directly by a function name
    because it has no declared name.


12. INTERVIEW QUESTIONS
-------------------------

Q1. What is an anonymous function?
    A function without a name.

Q2. Where are anonymous functions commonly used?
    Callbacks, array methods, event handling,
    and IIFEs.

Q3. Can an anonymous function be stored in a variable?
    Yes.

Q4. Can an anonymous function return a value?
    Yes.

Q5. Can an anonymous function be passed as an argument?
    Yes.

Q6. Is every function expression anonymous?
    No. A function expression can also have a name.

====================================================
                    END
====================================================
*/
