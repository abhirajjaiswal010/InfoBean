/*
====================================================
             JAVASCRIPT DEFAULT PARAMETERS
====================================================

1. DEFINITION
--------------

Default Parameters allow us to assign default
values to function parameters.

If an argument is missing or undefined,
JavaScript uses the default value.

Introduced in ES6 (2015).an agruement is omitted or explictly define as undefine

Specify value that sould used when 


2. SYNTAX
----------

function functionName(parameter = defaultValue) {
    // Function body
}


3. BASIC EXAMPLE
-----------------
*/

function greet(name = "Guest") {
  console.log("Hello " + name);
}

greet("Abhiraj");
greet();

// Output:
// Hello Abhiraj
// Hello Guest

/*
4. DEFAULT PARAMETERS WITH MULTIPLE PARAMETERS
------------------------------------------------
*/

function introduce(name = "Guest", age = 18) {
  console.log(name, age);
}

introduce("Abhiraj", 21);
introduce("Rahul");
introduce();

// Output:
// Abhiraj 21
// Rahul 18
// Guest 18

/*
5. PASSING UNDEFINED
---------------------
Passing undefined activates the default value.
*/

function welcome(name = "Guest") {
  console.log(name);
}

welcome(undefined);

// Output:
// Guest

/*
6. PASSING NULL
----------------
Passing null does NOT activate the default value.

Default parameters work only when the argument
is missing or undefined.
*/

function showName(name = "Guest") {
  console.log(name);
}

showName(null);

// Output:
// null

/*
7. PASSING ZERO, FALSE AND EMPTY STRING
-----------------------------------------
These are valid values, so default values
are NOT used.
*/

function display(value = 100) {
  console.log(value);
}

display(0);
display(false);
display("");

// Output:
// 0
// false
// (empty string)

/*
8. DEFAULT PARAMETER WITH EXPRESSION
--------------------------------------
Default values can contain expressions.
*/

function calculate(a, b = 10 + 5) {
  return a + b;
}

console.log(calculate(20));

// Output:
// 35

/*
9. DEFAULT PARAMETER USING ANOTHER PARAMETER
-----------------------------------------------
A later parameter can use an earlier parameter
in its default expression.
*/

function calculateTotal(price, quantity = 2, total = price * quantity) {
  return total;
}

console.log(calculateTotal(100));
console.log(calculateTotal(100, 3));

// Output:
// 200
// 300

/*
10. DEFAULT PARAMETER WITH FUNCTION CALL
------------------------------------------
A function can be called as a default value.
*/

function getDefaultName() {
  return "Guest";
}

function greetUser(name = getDefaultName()) {
  console.log("Welcome " + name);
}

greetUser();
greetUser("Abhiraj");

// Output:
// Welcome Guest
// Welcome Abhiraj

/*
11. DEFAULT PARAMETERS AND POSITION
-------------------------------------
Parameters are assigned values according
to their positions.
*/

function student(name = "Guest", age = 18) {
  console.log(name, age);
}

student(undefined, 21);

// Output:
// Guest 21

/*
12. DEFAULT PARAMETERS WITH ARROW FUNCTIONS
---------------------------------------------
*/

const add = (a = 10, b = 20) => {
  return a + b;
};

console.log(add());
console.log(add(5));
console.log(add(5, 15));

// Output:
// 30
// 25
// 20

/*
13. DEFAULT PARAMETERS VS OR (||)
-----------------------------------
Default parameters activate for missing
arguments or undefined.

The || operator activates for all falsy values.
*/

function test(value = 100) {
  console.log(value);
}

test(0);

// Output:
// 0

console.log(0 || 100);

// Output:
// 100

/*
14. IMPORTANT PROPERTIES
-------------------------

1. Introduced in ES6.
2. Assigns fallback values to parameters.
3. Activates when an argument is missing.
4. Activates when undefined is passed.
5. Does not activate for null.
6. Does not activate for 0, false or "".
7. Can contain expressions.
8. Can use previously declared parameters.
9. Works with normal and arrow functions.
10. Default parameters are evaluated when
    the function is called.


15. INTERVIEW QUESTIONS
-------------------------

Q1. What are default parameters?
    Parameters with predefined default values.

Q2. When are default values used?
    When an argument is missing or undefined.

Q3. Does null activate a default parameter?
    No.

Q4. Does 0 activate a default parameter?
    No.

Q5. Can one parameter use another parameter
    as its default value?
    Yes, an earlier parameter can be used.

Q6. Are default parameters supported in
    arrow functions?
    Yes.

====================================================
                    END
====================================================
*/
