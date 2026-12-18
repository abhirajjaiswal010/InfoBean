
/*
====================================================
            JAVASCRIPT NAMED FUNCTION EXPRESSION
====================================================

1. DEFINITION
--------------

A Named Function Expression is a function
expression that has its own function name.

The function is assigned to a variable,
but it also has an internal name.

The internal name can be accessed inside
the function body.


2. SYNTAX
----------

const variableName = function functionName() {
    // Function body
};


3. BASIC EXAMPLE
-----------------
*/

const greet = function sayHello() {
    console.log("Hello Buddy!");
};

greet();

// Output:
// Hello Buddy!

// sayHello(); // ReferenceError


/*
4. FUNCTION WITH PARAMETERS
-----------------------------
*/

const add = function calculateSum(a, b) {
    return a + b;
};

console.log(add(10, 20));

// Output:
// 30


/*
5. INTERNAL FUNCTION NAME
---------------------------
The internal function name can be used
inside the function body.
*/

const introduce = function welcomeUser(name) {
    console.log("Welcome " + name);
    console.log("Function name:", welcomeUser.name);
};

introduce("Abhiraj");

// Output:
// Welcome Abhiraj
// Function name: welcomeUser


/*
6. RECURSION USING NAMED FUNCTION EXPRESSION
----------------------------------------------
A function can call itself using its internal name.

Recursion means a function calling itself.
*/

const factorial = function calculateFactorial(num) {

    if (num === 0) {
        return 1;
    }

    return num * calculateFactorial(num - 1);
};

console.log(factorial(5));

// Output:
// 120


/*
7. INTERNAL NAME CANNOT BE REASSIGNED
---------------------------------------
The internal function name is not writable
from inside the function.
*/

const demo = function myFunction() {

    console.log("Running function");

    // myFunction = null;
    // TypeError in strict mode
};

demo();


/*
8. FUNCTION NAME PROPERTY
--------------------------
JavaScript provides the name property
to identify a function.
*/

const show = function displayMessage() {
    console.log("Hello");
};

console.log(show.name);

// Output:
// displayMessage


/*
9. HOISTING BEHAVIOUR
-----------------------
Named Function Expressions follow the
same hoisting behavior as function expressions.

They cannot be called before the variable
has been initialized.
*/

// test(); // ReferenceError

const test = function testFunction() {
    console.log("Named Function Expression");
};

test();

// Output:
// Named Function Expression


/*
10. DECLARATION VS NAMED FUNCTION EXPRESSION
----------------------------------------------

Function Declaration:

function greet() {
    console.log("Hello");
}

Named Function Expression:

const greetUser = function sayHello() {
    console.log("Hello");
};


11. IMPORTANT PROPERTIES
-------------------------

1. It is a type of function expression.
2. It has an internal function name.
3. It is assigned to a variable.
4. The internal name is accessible inside
   the function body.
5. The internal name is not accessible
   outside the function.
6. Useful for recursion.
7. Supports parameters and return values.
8. Its variable follows let/const hoisting rules.


12. INTERVIEW QUESTIONS
-------------------------

Q1. What is a Named Function Expression?
    A function expression with its own name.

Q2. Can we call it using its internal name
    outside the function?
    No.

Q3. Can we use its internal name for recursion?
    Yes.

Q4. Is it hoisted like a function declaration?
    No.

Q5. What is the difference between the variable
    name and internal function name?

    Variable name:
        Used to call the function from outside.

    Internal function name:
        Used inside the function body.

====================================================
                    END
====================================================
*/
