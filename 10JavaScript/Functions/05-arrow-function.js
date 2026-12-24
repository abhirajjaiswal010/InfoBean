/*
====================================================
                 JAVASCRIPT ARROW FUNCTION
====================================================

1. DEFINITION
--------------

An Arrow Function is a shorter way to write
functions in JavaScript.

It was introduced in ES6 (2015).

It uses the => (arrow) operator instead of
the traditional function keyword.


2. BASIC SYNTAX
----------------

const functionName = (parameters) => {
    // Function body
};

functionName();


3. BASIC EXAMPLE
-----------------
*/

const greet = () => {
  console.log("Hello Abhiraj!");
};

greet();

// Output:
// Hello Abhiraj!

/*
4. ARROW FUNCTION WITH PARAMETERS
-----------------------------------
*/

const add = (a, b) => {
  console.log(a + b);
};

add(10, 20);

// Output:
// 30

/*
5. ARROW FUNCTION WITH RETURN
------------------------------
*/

const multiply = (a, b) => {
  return a * b;
};

console.log(multiply(5, 4));

// Output:
// 20

/*
6. IMPLICIT RETURN
-------------------
If an arrow function contains only one
expression, we can remove curly braces
and the return keyword.

This is called implicit return.
*/

const square = (num) => num * num;

console.log(square(5));

// Output:
// 25

/*
7. SINGLE PARAMETER
--------------------
Parentheses are optional for a single
parameter.
*/

const double = (num) => num * 2;

console.log(double(10));

// Output:
// 20

/*
8. ZERO PARAMETERS
-------------------
Parentheses are mandatory when there
are no parameters.
*/

const message = () => "Welcome to JavaScript";

console.log(message());

// Output:
// Welcome to JavaScript

/*
9. MULTIPLE PARAMETERS
------------------------
Parentheses are mandatory for multiple
parameters.
*/

const subtract = (a, b) => a - b;

console.log(subtract(20, 5));

// Output:
// 15

/*
10. RETURNING AN OBJECT
-------------------------
Wrap the object in parentheses to
return it implicitly.
*/

const getStudent = () => ({
  name: "Abhiraj",
  age: 21,
  course: "B.Tech",
});

console.table(getStudent());

// Output:
// ┌─────────┬───────────┐
// │ (index) │ Values    │
// ├─────────┼───────────┤
// │ name    │ 'Abhiraj' │
// │ age     │ 21        │
// │ course  │ 'B.Tech'  │
// └─────────┴───────────┘

/*
11. ARROW FUNCTION WITH ARRAY METHODS
---------------------------------------
*/

let numbers = [1, 2, 3, 4, 5];

// map()
let doubled = numbers.map((num) => num * 2);

console.log(doubled);

// Output:
// [2, 4, 6, 8, 10]

// filter()
let evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log(evenNumbers);

// Output:
// [2, 4]

// forEach()
numbers.forEach((num) => console.log(num));

// Output:
// 1
// 2
// 3
// 4
// 5

/*
12. ARROW FUNCTION WITH CALLBACK
----------------------------------
*/

const calculate = (a, b, operation) => {
  return operation(a, b);
};

const result = calculate(10, 5, (x, y) => x + y);

console.log(result);

// Output:
// 15

/*
13. LEXICAL THIS
-----------------
Arrow functions do not have their own 'this'.

They inherit 'this' from their surrounding
(lexical) scope.
*/

const student = {
  name: "Abhiraj",

  showName() {
    const display = () => {
      console.log(this.name);
    };

    display();
  },
};

student.showName();

// Output:
// Abhiraj

/*
14. ARROW FUNCTION VS NORMAL FUNCTION
--------------------------------------

Normal Function:
- Has its own 'this'.
- Can be used as a constructor with new.
- Has an arguments object in ordinary functions.

Arrow Function:
- Does not have its own 'this'.
- Cannot be used as a constructor.
- Does not have its own arguments object.
*/

/*
15. ARROW FUNCTION CANNOT BE USED WITH new
--------------------------------------------
*/

// const Person = (name) => {
//     this.name = name;
// };

// let p = new Person("Raj");
// TypeError: Person is not a constructor

/*
16. IMPORTANT PROPERTIES
-------------------------

1. Introduced in ES6.
2. Uses the => operator.
3. Provides shorter syntax.
4. Supports implicit return.
5. Does not have its own this.
6. Does not have its own arguments object.
7. Cannot be used as a constructor.
8. Cannot be used with new.
9. Does not have a prototype property.
10. Commonly used for callbacks and array methods.


17. INTERVIEW QUESTIONS
-------------------------

Q1. What is an arrow function?
    A shorter syntax for writing functions.

Q2. When were arrow functions introduced?
    ES6 (2015).

Q3. What is implicit return?
    Returning an expression without using
    the return keyword or curly braces.

Q4. Does an arrow function have its own this?
    No. It inherits this from the surrounding scope.

Q5. Can we use an arrow function as a constructor?
    No.

Q6. Can an arrow function use the arguments object?
    It does not have its own arguments object.

Q7. Can we return an object implicitly?
    Yes, by wrapping the object in parentheses.

====================================================
                    END
====================================================
*/
//class work 
{
  const add = (a, b) => {
    return a + b;
  };

  console.log(add(10, 20));
}

//-------------------

{
  let len = (s) => s.length;

  console.log(len("abhiraj"));
}

//-------------------
{
  let calc = (a, b) => {
    let sum = a + b;
    let product = a * b;
    console.log("sum is ", sum);
    return product;
  };

  console.log(calc(10,20))
}
//-------------------
