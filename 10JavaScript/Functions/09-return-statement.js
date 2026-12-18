
/*
====================================================
              JAVASCRIPT RETURN STATEMENT
====================================================

1. DEFINITION
--------------

The return statement is used to send a value
from a function back to the place where
the function was called.

It also terminates the function execution.


2. SYNTAX
----------

function functionName() {
    return value;
}


3. BASIC RETURN EXAMPLE
-------------------------
*/

function add() {
    return 10 + 20;
}

let result = add();

console.log(result);

// Output:
// 30


/*
4. RETURN VS CONSOLE.LOG
--------------------------
console.log() displays a value.
return sends a value back to the caller.
*/

function showMessage() {
    console.log("Hello Buddy!");
}

function getMessage() {
    return "Hello Buddy!";
}

showMessage();

// Output:
// Hello Buddy!

let message = getMessage();

console.log(message);

// Output:
// Hello Buddy!


/*
5. RETURN WITH PARAMETERS
---------------------------
*/

function multiply(a, b) {
    return a * b;
}

console.log(multiply(5, 4));

// Output:
// 20


/*
6. RETURN TERMINATES FUNCTION EXECUTION
-----------------------------------------
Statements after return are not executed.
*/

function test() {
    console.log("Before return");

    return 100;

    console.log("After return"); // Unreachable
}

console.log(test());

// Output:
// Before return
// 100


/*
7. RETURN WITHOUT VALUE
-------------------------
If return is used without a value,
the function returns undefined.
*/

function demo() {
    return;
}

console.log(demo());

// Output:
// undefined


/*
8. FUNCTION WITHOUT RETURN
----------------------------
A function without an explicit return
also returns undefined.
*/

function greet() {
    console.log("Hello!");
}

let output = greet();

console.log(output);

// Output:
// Hello!
// undefined


/*
9. RETURN WITH CONDITIONAL STATEMENTS
---------------------------------------
*/

function checkAge(age) {
    if (age >= 18) {
        return "Eligible";
    }

    return "Not Eligible";
}

console.log(checkAge(21));
console.log(checkAge(15));

// Output:
// Eligible
// Not Eligible


/*
10. MULTIPLE RETURN STATEMENTS
--------------------------------
A function can contain multiple return statements.
However, only the first executed return is reached.
*/

function checkNumber(num) {
    if (num > 0) {
        return "Positive";
    }

    if (num < 0) {
        return "Negative";
    }

    return "Zero";
}

console.log(checkNumber(10));
console.log(checkNumber(-5));
console.log(checkNumber(0));

// Output:
// Positive
// Negative
// Zero


/*
11. RETURNING AN ARRAY
-----------------------
A function can return an array.
*/

function getNumbers() {
    return [10, 20, 30, 40];
}

let numbers = getNumbers();

console.log(numbers);

// Output:
// [10, 20, 30, 40]


/*
12. RETURNING AN OBJECT
------------------------
*/

function getStudent() {
    return {
        name: "Abhiraj",
        age: 21,
        course: "B.Tech"
    };
}

let student = getStudent();

console.log(student);
console.log(student.name);

// Output:
// { name: 'Abhiraj', age: 21, course: 'B.Tech' }
// Abhiraj


/*
13. RETURNING A FUNCTION
-------------------------
A function can return another function.
*/

function outer() {
    return function inner() {
        return "Inner Function";
    };
}

let resultFunction = outer();

console.log(resultFunction());

// Output:
// Inner Function


/*
14. RETURN IN LOOPS
---------------------
Using return inside a function terminates
the entire function, not just the loop.
*/

function findNumber(numbers, target) {
    for (let num of numbers) {
        if (num === target) {
            return "Found";
        }
    }

    return "Not Found";
}

console.log(findNumber([10, 20, 30], 20));
console.log(findNumber([10, 20, 30], 50));

// Output:
// Found
// Not Found


/*
15. RETURN AND AUTOMATIC SEMICOLON INSERTION
----------------------------------------------
Be careful when writing return on a separate line.

JavaScript may automatically insert a semicolon
after return, causing undefined to be returned.
*/

// Incorrect:
function getValue() {
    return
    {
        name: "Abhiraj"
    };
}

console.log(getValue());

// Output:
// undefined


// Correct:
function getCorrectValue() {
    return {
        name: "Abhiraj"
    };
}

console.log(getCorrectValue());

// Output:
// { name: 'Abhiraj' }


/*
16. IMPORTANT PROPERTIES
-------------------------

1. Sends a value back to the caller.
2. Terminates function execution.
3. Can return numbers, strings, arrays and objects.
4. Can return another function.
5. Can be used multiple times in a function.
6. Only the first executed return is reached.
7. Return without a value gives undefined.
8. No explicit return also gives undefined.
9. Return inside a loop terminates the function.
10. A function can return only one value directly.
    Multiple values can be grouped in an array or object.


17. INTERVIEW QUESTIONS
-------------------------

Q1. What is the return statement?
    It sends a value back from a function.

Q2. Does return terminate function execution?
    Yes.

Q3. What happens if there is no return?
    The function returns undefined.

Q4. What does return without a value return?
    undefined.

Q5. Can a function return an object?
    Yes.

Q6. Can a function return another function?
    Yes.

Q7. What happens when return is used inside
    a loop?
    It terminates the entire function.

Q8. Can we write return on a separate line
    from its value?
    Avoid doing so because automatic semicolon
    insertion can cause unexpected results.

====================================================
                    END
====================================================
*/
