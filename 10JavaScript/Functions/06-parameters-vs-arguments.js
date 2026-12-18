
/*
====================================================
             PARAMETERS VS ARGUMENTS
====================================================

1. PARAMETERS
--------------

Parameters are variables declared inside
the function definition.

They act as placeholders for incoming values.


2. ARGUMENTS
-------------

Arguments are actual values passed to a
function when it is called.


3. BASIC EXAMPLE
-----------------
*/

function greet(name) {       // name = Parameter
    console.log("Hello " + name);
}

greet("Abhiraj");            // "Abhiraj" = Argument

// Output:
// Hello Abhiraj!


/*
4. MULTIPLE PARAMETERS AND ARGUMENTS
--------------------------------------
*/

function add(a, b) {         // a, b = Parameters
    console.log(a + b);
}

add(10, 20);                 // 10, 20 = Arguments

// Output:
// 30


/*
5. POSITIONAL ARGUMENTS
-------------------------
Arguments are assigned to parameters
according to their position.
*/

function introduce(name, age, city) {
    console.log(name);
    console.log(age);
    console.log(city);
}

introduce("Abhiraj", 21, "Indore");

// Output:
// Abhiraj
// 21
// Indore


/*
6. FEWER ARGUMENTS THAN PARAMETERS
------------------------------------
If fewer arguments are passed, the remaining
parameters receive undefined (unless defaults
are provided).
*/

function showDetails(name, age, city) {
    console.log(name);
    console.log(age);
    console.log(city);
}

showDetails("Abhiraj", 21);

// Output:
// Abhiraj
// 21
// undefined


/*
7. MORE ARGUMENTS THAN PARAMETERS
----------------------------------
Extra arguments are not automatically assigned
to additional declared parameters.

They can still be accessed using rest parameters
or the arguments object in ordinary functions.
*/

function display(a, b) {
    console.log(a);
    console.log(b);
}

display(10, 20, 30, 40);

// Output:
// 10
// 20


/*
8. DEFAULT PARAMETERS
-----------------------
A parameter can have a default value.
The default is used when the argument is
missing or undefined.
*/

function welcome(name = "Guest") {
    console.log("Welcome " + name);
}

welcome("Abhiraj");
welcome();
welcome(undefined);
welcome(null);

// Output:
// Welcome Abhiraj
// Welcome Guest
// Welcome Guest
// Welcome null


/*
9. REST PARAMETERS
--------------------
Rest parameters collect remaining arguments
into an array.
*/

function calculateTotal(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(calculateTotal(10, 20, 30));
console.log(calculateTotal(5, 10, 15, 20));

// Output:
// 60
// 50


/*
10. ARGUMENTS OBJECT
---------------------
Ordinary functions have an arguments object
containing the arguments passed to them.

It is array-like, but it is not a real array.
*/

function showArguments() {
    console.log(arguments);
    console.log(arguments[0]);
    console.log(arguments[1]);
    console.log(arguments.length);
}

showArguments("JavaScript", 100, true);

// Output:
// [Arguments] { '0': 'JavaScript', '1': 100, '2': true }
// JavaScript
// 100
// 3


/*
11. ARGUMENTS OBJECT VS REST PARAMETERS
-----------------------------------------

arguments:
- Available in ordinary functions.
- Not a real array.
- Not available as an own object in arrow functions.

Rest parameters:
- Written using ... syntax.
- Collect remaining arguments into a real array.
- Work in both normal and arrow functions.
*/

function normalFunction(...values) {
    console.log(Array.isArray(values));
}

normalFunction(10, 20, 30);

// Output:
// true


/*
12. PASSING VARIABLES AS ARGUMENTS
------------------------------------
*/

let username = "Abhiraj";

function printName(name) {
    console.log(name);
}

printName(username);

// Output:
// Abhiraj


/*
13. INTERVIEW QUESTIONS
-------------------------

Q1. What are parameters?
    Variables declared in the function definition.

Q2. What are arguments?
    Actual values passed during the function call.

Q3. What happens if fewer arguments are passed?
    Missing parameters receive undefined unless
    default values are provided.

Q4. What happens if extra arguments are passed?
    They are not automatically assigned to
    undeclared parameters.

Q5. What is the arguments object?
    An array-like object containing arguments
    passed to an ordinary function.

Q6. Are rest parameters a real array?
    Yes.

Q7. Does an arrow function have its own
    arguments object?
    No.


14. QUICK COMPARISON
---------------------

Parameters:
    function add(a, b) {}

Arguments:
    add(10, 20);

a, b:
    Parameters

10, 20:
    Arguments

====================================================
                    END
====================================================
*/
