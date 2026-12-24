
/*
====================================================
              JAVASCRIPT FUNCTION EXPRESSION
====================================================

1. DEFINITION
--------------

A Function Expression is a way to create a
function and assign it to a variable.

The function can be anonymous or named.

Unlike a function declaration, a function
expression is not fully hoisted.



2. SYNTAX
----------

const variableName = function(parameters) {
    // Function body
};

variableName(); // Function call


3. BASIC FUNCTION EXPRESSION
------------------------------
*/

const greet = function () {
    console.log("Hello Buddy!");
};

greet();

// Output:
// Hello Buddy!


/*
4. FUNCTION EXPRESSION WITH PARAMETERS
----------------------------------------
*/

const add = function (a, b) {
    console.log(a + b);
};

add(10, 20);

// Output:
// 30


/*
5. FUNCTION EXPRESSION WITH RETURN
------------------------------------
*/

const multiply = function (a, b) {
    return a * b;
};

let result = multiply(5, 4);

console.log(result);

// Output:
// 20


/*
6. ANONYMOUS FUNCTION EXPRESSION
----------------------------------
A function without a name is called
an anonymous function.

Here, the function is assigned to a variable.
*/

const welcome = function () {
    console.log("Welcome to JavaScript");
};

welcome();

// Output:
// Welcome to JavaScript


/*
7. NAMED FUNCTION EXPRESSION
------------------------------
A function expression can also have a name.

The internal name is useful for recursion
and debugging.
*/

const factorial = function calculate(num) {
    if (num === 0) {
        return 1;
    }

    return num * calculate(num - 1);
};

console.log(factorial(5));

// Output:
// 120

// calculate(5); // ReferenceError outside the function


/*
8. HOISTING IN FUNCTION EXPRESSION
------------------------------------
The function expression itself is not hoisted
like a function declaration.

Using a const variable before initialization
causes a ReferenceError.
*/

// greetUser(); // ReferenceError

const greetUser = function () {
    console.log("Hello User");
};

greetUser();

// Output:
// Hello User


/*
9. FUNCTION EXPRESSION WITH DEFAULT PARAMETERS
------------------------------------------------
*/

const introduce = function (name = "Guest") {
    console.log("Hello " + name);
};

introduce("Abhiraj");
introduce();

// Output:
// Hello Abhiraj
// Hello Guest


/*
10. FUNCTION EXPRESSION WITH CONDITIONS
-----------------------------------------
*/

const checkAge = function (age) {
    if (age >= 18) {
        return "Eligible";
    }

    return "Not Eligible";
};

console.log(checkAge(21));
console.log(checkAge(15));

// Output:
// Eligible
// Not Eligible


/*
11. FUNCTION EXPRESSION AS A CALLBACK
---------------------------------------
A function expression can be passed as an
argument to another function.
*/

function calculate(a, b, operation) {
    return operation(a, b);
}

const subtraction = function (x, y) {
    return x - y;
};

console.log(calculate(20, 10, subtraction));

// Output:
// 10


/*
12. IMPORTANT PROPERTIES
-------------------------

1. Function is assigned to a variable.
2. The function can be anonymous or named.
3. It can accept parameters.
4. It can return values.
5. It can be passed as an argument.
6. It can be stored in variables.
7. The function expression is not hoisted
   like a function declaration.
8. With const or let, the variable remains
   in the Temporal Dead Zone until initialized.


13. FUNCTION DECLARATION VS EXPRESSION
----------------------------------------

Function Declaration:

function greet() {
    console.log("Hello");
}

Function Expression:

const greet = function () {
    console.log("Hello");
};


14. INTERVIEW QUESTIONS
-------------------------

Q1. What is a function expression?
    A function assigned to a variable.

Q2. Can a function expression be anonymous?
    Yes.

Q3. Can a function expression have a name?
    Yes, it is called a named function expression.

Q4. Is a function expression hoisted?
    The function expression is not hoisted
    like a function declaration.

Q5. Can we call a function expression before
    its initialization?
    No, not when stored in let or const.

Q6. What is the main difference between
    function declaration and expression?

    Declaration:
        Can be called before its declaration.

    Expression:
        Cannot be called before initialization
        when assigned to let or const.

====================================================
                    END
====================================================
*/


{
    add()

    const add=function add(){
        console.log(2+63);
        
    }
    //output ---> error 
}