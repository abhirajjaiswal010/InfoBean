
/*
====================================================
             JAVASCRIPT FUNCTION DECLARATION
====================================================

1. DEFINITION
--------------

A Function Declaration is a way to define a
function using the 'function' keyword followed
by a function name.

It is also called a Named Function Declaration.


2. SYNTAX
----------

function functionName(parameters) {
    // Function body
}

functionName(); // Function call


3. BASIC EXAMPLE
-----------------
*/

function greet() {
    console.log("Hello Buddy!");
}

greet();

// Output:
// Hello Buddy!


/*
4. FUNCTION DECLARATION WITH PARAMETERS
-----------------------------------------
*/

function add(a, b) {
    console.log(a + b);
}

add(10, 20);

// Output: 30


/*
5. FUNCTION DECLARATION WITH RETURN
-------------------------------------
*/

function multiply(a, b) {
    return a * b;
}

let result = multiply(5, 4);

console.log(result);

// Output: 20


/*
6. HOISTING IN FUNCTION DECLARATION
------------------------------------
Function declarations are hoisted.

This means we can call a function before
its declaration in the code.
*/

sayHello();

function sayHello() {
    console.log("Function Hoisting!");
}

// Output:
// Function Hoisting!


/*
7. FUNCTION DECLARATION VS VARIABLE
------------------------------------
A function declaration can be called before
its declaration, unlike a function expression
stored in a let or const variable.
*/

console.log(square(5));

function square(num) {
    return num * num;
}

// Output: 25


/*
8. FUNCTION DECLARATION WITH DEFAULT PARAMETERS
------------------------------------------------
*/

function welcome(name = "Guest") {
    console.log("Welcome " + name);
}

welcome("Abhiraj");
welcome();

// Output:
// Welcome Abhiraj
// Welcome Guest


/*
9. FUNCTION DECLARATION WITH CONDITIONS
-----------------------------------------
*/

function checkNumber(num) {
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}

console.log(checkNumber(10));
console.log(checkNumber(-5));
console.log(checkNumber(0));

// Output:
// Positive
// Negative
// Zero


/*
10. FUNCTION DECLARATION IN BLOCK SCOPE
-----------------------------------------
In modern JavaScript, block-level function
declarations are block-scoped in strict mode.

Avoid relying on their behavior outside the block.
*/

{
    function message() {
        console.log("Inside Block");
    }

    message();
}

// Output:
// Inside Block


/*
11. IMPORTANT PROPERTIES
-------------------------

1. Uses the 'function' keyword.
2. Must have a function name.
3. Can accept parameters.
4. Can return values.
5. Supports function hoisting.
6. Can be called before its declaration.
7. Creates a function object.
8. Can be used with recursion.


12. INTERVIEW QUESTIONS
-------------------------

Q1. What is a function declaration?
    A named function defined using the function keyword.

Q2. Is function declaration hoisted?
    Yes. Its function definition is available
    before its declaration during execution.

Q3. Can we call it before declaration?
    Yes.

Q4. Does a function declaration require a name?
    Yes.

Q5. What is the difference between declaration
    and expression?

    Declaration:
        function greet() {}

    Expression:
        const greet = function() {};

Q6. Can a function declaration return a value?
    Yes.

====================================================
                    END
====================================================
*/
