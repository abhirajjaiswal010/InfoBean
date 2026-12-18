/*
=================================================
15. IIFE (IMMEDIATELY INVOKED FUNCTION EXPRESSION)
=================================================

Definition:
A function that executes immediately after
it is defined is called an IIFE.

Syntax:

(function () {
    // Code
})();

=================================================
1. BASIC IIFE
=================================================
*/

(function () {
  console.log("Hello JavaScript");
})();

// Output:
// Hello JavaScript

/*
=================================================
2. IIFE WITH PARAMETERS
=================================================
*/

(function (name) {
  console.log("Hello", name);
})("Abhiraj");

// Output:
// Hello Abhiraj

/*
=================================================
3. IIFE WITH RETURN VALUE
=================================================
*/

let result = (function (a, b) {
  return a + b;
})(10, 20);

console.log(result);

// Output:
// 30

/*
=================================================
4. ARROW FUNCTION IIFE
=================================================
*/

(() => {
  console.log("Arrow Function IIFE");
})();

// Output:
// Arrow Function IIFE

/*
=================================================
5. IIFE WITH VARIABLES
=================================================
*/

(function () {
  let username = "Abhiraj";

  console.log(username);
})();

// Output:
// Abhiraj

// console.log(username);
// ReferenceError: username is not defined

/*
=================================================
6. IIFE WITH DATA PRIVACY
=================================================
*/

const account = (function () {
  let balance = 5000;

  return {
    deposit: function (amount) {
      balance += amount;
      console.log("Balance:", balance);
    },

    withdraw: function (amount) {
      if (amount > balance) {
        console.log("Insufficient Balance");
        return;
      }

      balance -= amount;
      console.log("Balance:", balance);
    },
  };
})();

account.deposit(1000);
account.withdraw(2000);

// Output:
// Balance: 6000
// Balance: 4000

// balance is private.
// It can only be modified through returned methods.

/*
=================================================
7. NAMED IIFE
=================================================
*/

(function welcome() {
  console.log("Welcome to IIFE");
})();

// Output:
// Welcome to IIFE

// welcome() cannot be called outside
// this function expression.

/*
=================================================
8. IIFE WITH STRICT MODE
=================================================
*/

(function () {
  "use strict";

  let message = "Strict Mode Enabled";

  console.log(message);
})();

// Output:
// Strict Mode Enabled

/*
=================================================
9. IIFE WITH UNARY OPERATOR
=================================================
*/

// JavaScript also allows these patterns:

(function () {
  console.log("IIFE using parentheses");
})();

(function () {
  console.log("IIFE using semicolon");
})();

// Unary operators can also turn a function
// expression into an expression.

+(function () {
  console.log("IIFE using +");
})();

// Output:
// IIFE using parentheses
// IIFE using semicolon
// IIFE using +

/*
=================================================
10. WHY DO WE USE IIFE?
=================================================

1. Immediate Execution
2. Private Scope
3. Avoid Global Variable Pollution
4. Data Encapsulation
5. Initialize Application Code

=================================================
IMPORTANT POINTS
=================================================

1. IIFE executes immediately.
2. IIFE is usually written as a function expression.
3. IIFE can accept parameters.
4. IIFE can return values.
5. IIFE can create private variables.
6. IIFE can be written using arrow functions.
7. IIFE does not need to be called separately.

=================================================
INTERVIEW QUESTIONS
=================================================

Q1. What is IIFE?

Ans: A function expression that executes immediately
after its definition.

Q2. Why are parentheses used around an IIFE?

Ans: They make JavaScript interpret the function
as an expression.

Q3. Can IIFE accept parameters?

Ans: Yes.

Q4. Can IIFE return a value?

Ans: Yes.

Q5. Can we create a closure using IIFE?

Ans: Yes. Returned functions can retain access
to variables inside the IIFE.

Q6. What is the main use of IIFE?

Ans: Creating an isolated scope and avoiding
unnecessary global variables.

=================================================
END OF TOPIC
=================================================
*/
