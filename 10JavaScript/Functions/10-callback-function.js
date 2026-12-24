/*
====================================================
               JAVASCRIPT CALLBACK FUNCTION
====================================================

1. DEFINITION
--------------

A Callback Function is a function passed as
an argument to another function.

The receiving function calls the callback
when required.

A callback can be executed immediately or later.


2. BASIC SYNTAX
----------------

function mainFunction(callback) {
    callback();
}

mainFunction(callbackFunction);


3. BASIC EXAMPLE
-----------------
*/

function greet(callback) {
  console.log("Hello!");

  callback();
}

function sayWelcome() {
  console.log("Welcome to JavaScript!");
}

greet(sayWelcome);

// Output:
// Hello!
// Welcome to JavaScript!

/*
4. ANONYMOUS FUNCTION AS CALLBACK
----------------------------------
We can pass an anonymous function directly.
*/

function process(callback) {
  console.log("Processing...");
  callback();
}

process(function () {
  console.log("Process Completed!");
});

// Output:
// Processing...
// Process Completed!

/*
5. ARROW FUNCTION AS CALLBACK
-------------------------------
*/

function calculate(a, b, callback) {
  let result = callback(a, b);
  console.log(result);
}

calculate(10, 5, (x, y) => x + y);
calculate(10, 5, (x, y) => x * y);

// Output:
// 15
// 50

/*
6. CALLBACK WITH PARAMETERS
------------------------------
The receiving function can pass arguments
to the callback function.
*/

function introduce(callback) {
  let name = "Abhiraj";
  let age = 21;

  callback(name, age);
}

function display(name, age) {
  console.log("Name:", name);
  console.log("Age:", age);
}

introduce(display);

// Output:
// Name: Abhiraj
// Age: 21

/*
7. CALLBACK WITH ARRAY forEach()
----------------------------------
forEach() accepts a callback function
and executes it for each array element.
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
8. CALLBACK WITH map()
-----------------------
map() executes a callback for each element
and creates a new array.
*/

let values = [1, 2, 3, 4];

let doubled = values.map(function (num) {
  return num * 2;
});

console.log(doubled);

// Output:
// [2, 4, 6, 8]

/*
9. CALLBACK WITH filter()
---------------------------
filter() uses a callback to decide
which elements should be included.
*/

let marks = [35, 80, 45, 90, 25];

let passed = marks.filter(function (mark) {
  return mark >= 40;
});

console.log(passed);

// Output:
// [80, 45, 90]

/*
10. SYNCHRONOUS CALLBACK
--------------------------
A synchronous callback executes immediately
during the execution of the receiving function.
*/

function first(callback) {
  console.log("First");
  callback();
  console.log("Third");
}

function second() {
  console.log("Second");
}

first(second);

// Output:
// First
// Second
// Third

/*
11. ASYNCHRONOUS CALLBACK
---------------------------
An asynchronous callback executes later,
after an asynchronous operation completes.
*/

console.log("Start");

setTimeout(function () {
  console.log("Callback Executed");
}, 2000);

console.log("End");

// Output:
// Start
// End
// Callback Executed (after approximately 2 seconds)

/*
12. CALLBACK HELL
-------------------
Callback Hell occurs when multiple callbacks
are nested deeply inside one another.

It makes code difficult to read and maintain.
*/

// Example:

function stepOne(callback) {
  setTimeout(() => {
    console.log("Step One");
    callback();
  }, 500);
}

function stepTwo(callback) {
  setTimeout(() => {
    console.log("Step Two");
    callback();
  }, 500);
}

function stepThree(callback) {
  setTimeout(() => {
    console.log("Step Three");
    callback();
  }, 500);
}

stepOne(() => {
  stepTwo(() => {
    stepThree(() => {
      console.log("All Steps Completed");
    });
  });
});

// Output:
// Step One
// Step Two
// Step Three
// All Steps Completed

/*
13. CALLBACK ERROR HANDLING
-----------------------------
A common Node.js callback convention is
(error, result).

The first argument represents an error.
*/

function getData(callback) {
  let error = null;
  let data = "User Data";

  callback(error, data);
}

getData(function (error, result) {
  if (error) {
    console.log("Error:", error);
    return;
  }

  console.log("Result:", result);
});

// Output:
// Result: User Data

/*
14. IMPORTANT PROPERTIES
-------------------------

1. A callback is a function passed as an argument.
2. It can be a named or anonymous function.
3. It can be written using arrow function syntax.
4. It can execute synchronously or asynchronously.
5. It can receive arguments.
6. Commonly used in array methods.
7. Used in event handling.
8. Used in timers and asynchronous operations.
9. Deeply nested callbacks can cause callback hell.
10. A callback is not automatically asynchronous.


15. INTERVIEW QUESTIONS
-------------------------

Q1. What is a callback function?
    A function passed as an argument to another function.

Q2. Is every callback asynchronous?
    No. A callback can be synchronous or asynchronous.

Q3. Give examples of callback functions.
    forEach(), map(), filter(), setTimeout(),
    and event listeners.

Q4. What is callback hell?
    Deeply nested callbacks that make code
    difficult to read and maintain.

Q5. Can an arrow function be a callback?
    Yes.

Q6. Who executes the callback?
    The receiving function decides when to call it.

Q7. What is the difference between passing
    a function and calling a function?

    greet:
        Passes the function itself.

    greet():
        Executes the function immediately.

====================================================
                    END
====================================================
*/

{
  function calculator(a, b, operation) {
    return operation(a, b);
  }

  // Callback functions
  function add(a, b) {
    return a + b;
  }

  function subtract(a, b) {
    return a - b;
  }

  function multiply(a, b) {
    return a * b;
  }

  function divide(a, b) {
    return a / b;
  }

  // Function calls
  console.log("Addition:", calculator(10, 5, add));
  console.log("Subtraction:", calculator(10, 5, subtract));
  console.log("Multiplication:", calculator(10, 5, multiply));
  console.log("Division:", calculator(10, 5, divide));
}
