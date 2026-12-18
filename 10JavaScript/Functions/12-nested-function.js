
/*
=================================================
13. NESTED FUNCTIONS
=================================================

Definition:
A function declared inside another function
is called a Nested Function.

Syntax:

function outerFunction() {

    function innerFunction() {
        // Code
    }

    innerFunction();
}

=================================================
1. BASIC NESTED FUNCTION
=================================================
*/

function outer() {

    console.log("Outer Function");

    function inner() {
        console.log("Inner Function");
    }

    inner();
}

outer();

// Output:
// Outer Function
// Inner Function


/*
=================================================
2. ACCESSING OUTER VARIABLES
=================================================
*/

function student() {

    let name = "Abhiraj";

    function display() {
        console.log(name);
    }

    display();
}

student();

// Output:
// Abhiraj


/*
=================================================
3. INNER FUNCTION WITH PARAMETERS
=================================================
*/

function calculate() {

    function add(a, b) {
        console.log("Sum =", a + b);
    }

    add(10, 20);
}

calculate();

// Output:
// Sum = 30


/*
=================================================
4. INNER FUNCTION RETURNING A VALUE
=================================================
*/

function calculate() {

    function multiply(a, b) {
        return a * b;
    }

    let result = multiply(5, 4);

    return result;
}

console.log(calculate());

// Output:
// 20


/*
=================================================
5. OUTER FUNCTION RETURNING INNER FUNCTION
=================================================
*/

function greet() {

    function message() {
        console.log("Welcome to JavaScript!");
    }

    return message;
}

let result = greet();

result();

// Output:
// Welcome to JavaScript!


/*
=================================================
6. VARIABLE SCOPE IN NESTED FUNCTIONS
=================================================
*/

function outerFunction() {

    let outerVariable = "I am Outer";

    function innerFunction() {

        let innerVariable = "I am Inner";

        console.log(outerVariable);
        console.log(innerVariable);
    }

    innerFunction();

    // console.log(innerVariable);
    // ReferenceError: innerVariable is not defined
}

outerFunction();

// Output:
// I am Outer
// I am Inner


/*
=================================================
7. PRACTICAL EXAMPLE: USER PROFILE
=================================================
*/

function userProfile(name) {

    function displayName() {
        console.log("User:", name);
    }

    function displayWelcome() {
        console.log("Welcome,", name);
    }

    displayName();
    displayWelcome();
}

userProfile("Abhiraj");

// Output:
// User: Abhiraj
// Welcome, Abhiraj


/*
=================================================
IMPORTANT POINTS
=================================================

1. A function can be defined inside another function.
2. Inner functions can access outer variables.
3. Outer functions cannot directly access inner variables.
4. Inner functions can be returned from outer functions.
5. Nested functions are useful for data hiding,
   code organization, and closures.

=================================================
INTERVIEW QUESTIONS
=================================================

Q1. What is a Nested Function?

Ans: A function defined inside another function.

Q2. Can an inner function access outer variables?

Ans: Yes, through lexical scope.

Q3. Can an outer function access inner variables?

Ans: No, inner variables are locally scoped.

Q4. Can a nested function be returned?

Ans: Yes, an outer function can return its inner function.

Q5. What concept is related to returning an inner
    function that remembers outer variables?

Ans: Closure.
*/
