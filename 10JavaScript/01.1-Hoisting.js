/*
========================================
        JAVASCRIPT HOISTING
========================================

 & Definition:
Hoisting is a JavaScript behavior in which
variable and function declarations are
processed before code execution.

JavaScript creates memory bindings before
executing the code.

========================================
1. VAR HOISTING
========================================
*/

console.log(a); // undefined

var a = 10;

console.log(a); // 10

/*
Output:
undefined
10

Reason:
var is hoisted and initialized with undefined.
*/

/*
========================================
2. LET HOISTING
========================================
*/

console.log(b); // ReferenceError

let b = 20;

/*
Output:
ReferenceError: Cannot access 'b'
before initialization.

? Reason:
let is hoisted but remains in Temporal
Dead Zone (TDZ) until initialization.
*/

/*
========================================
3. CONST HOISTING
========================================
*/

console.log(c); // ReferenceError

const c = 30;

/*
Output:
ReferenceError: Cannot access 'c'
before initialization.

Reason:
const is hoisted but remains in TDZ.
It must be initialized during declaration.
*/

/*
========================================
4. FUNCTION DECLARATION HOISTING
========================================
*/

greet();

function greet() {
  console.log("Hello JavaScript");
}

/*
Output:
Hello JavaScript

Reason:
Function declarations are fully hoisted.
They can be called before declaration.
*/

/*
========================================
5. FUNCTION EXPRESSION WITH VAR
========================================
*/

sayHello();

var sayHello = function () {
  console.log("Hello");
};

/*
Output:
TypeError: sayHello is not a function

Reason:
Only var declaration is hoisted.
Initially sayHello contains undefined.
*/

/*
========================================
6. FUNCTION EXPRESSION WITH LET
========================================
*/

sayHi();

let sayHi = function () {
  console.log("Hi");
};

/*
Output:
ReferenceError: Cannot access 'sayHi'
before initialization.

Reason:
let remains in TDZ.
*/

/*
========================================
7. ARROW FUNCTION HOISTING
========================================
*/

welcome();

var welcome = () => {
  console.log("Welcome");
};

/*
Output:
TypeError: welcome is not a function

Reason:
Arrow functions are function expressions.
They are not hoisted like function declarations.
*/

/*
========================================
8. BLOCK SCOPE WITH VAR
========================================
*/

{
  var x = 100;
}

console.log(x);

/*
Output:
100

Reason:
var is not block scoped.
*/

/*
========================================
9. BLOCK SCOPE WITH LET
========================================
*/

{
  let y = 200;
}

console.log(y);

/*
Output:
ReferenceError: y is not defined

Reason:
let is block scoped.
*/

/*
========================================
10. FUNCTION SCOPE
========================================
*/

function test() {
  var value = 500;
}

console.log(value);

/*
Output:
ReferenceError: value is not defined

Reason:
Variables declared inside a function
are not accessible outside it.
*/

/*
========================================
11. TEMPORAL DEAD ZONE (TDZ)
========================================
*/

{
  // console.log(num); // ReferenceError

  let num = 50;

  console.log(num); // 50
}

/*
Reason:
TDZ is the time between entering a scope
and initializing a let/const variable.
*/

/*
========================================
12. NESTED FUNCTION HOISTING
========================================
*/

function outer() {
  inner();

  function inner() {
    console.log("Inner function");
  }
}

outer();

/*
Output:
Inner function

Reason:
Function declarations are hoisted
within their respective function scope.
*/

/*
========================================
13. CLASS HOISTING
========================================
*/

// const obj = new Student(); // ReferenceError

class Student {
  constructor(name) {
    this.name = name;
  }
}

const obj = new Student("Abhiraj");

console.log(obj.name);

/*
Output:
Abhiraj

Reason:
Classes are hoisted but remain in TDZ
until their declaration is evaluated.
*/

/*
========================================
14. VAR REDECLARATION
========================================
*/

var number = 10;
var number = 20;

console.log(number);

/*
Output:
20

Reason:
var allows redeclaration in the same scope.
*/

/*
========================================
15. LET REDECLARATION ERROR
========================================
*/

// let age = 21;
// let age = 22;

/*
Output:
SyntaxError: Identifier 'age' has
already been declared.

Reason:
let does not allow redeclaration
in the same scope.
*/

/*
========================================
END OF HOISTING EXAMPLES
========================================
*/
