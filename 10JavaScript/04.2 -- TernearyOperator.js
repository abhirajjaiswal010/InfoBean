
/*
========================================================
              JAVASCRIPT TERNARY OPERATOR
========================================================

*  DEFINITION:
The ternary operator is a conditional operator that
evaluates a condition and returns one of two expressions
depending on whether the condition is true or false.

? SYNTAX:
condition ? expression_if_true : expression_if_false;

It is a shorter alternative to if-else.
*/


// ======================================================
// 1. BASIC TERNARY OPERATOR
// ======================================================

{let age = 21;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);}
// Output: Adult

// Explanation:
// age >= 18 is true.
// Therefore, "Adult" is returned.


// ======================================================
// 2. TERNARY VS IF-ELSE
// ======================================================

// Using if-else:

{let marks = 75;
let status;

if (marks >= 40) {
    status = "Pass";
} else {
    status = "Fail";
}

console.log(status);
// Output: Pass


// Using ternary operator:

let examStatus = marks >= 40 ? "Pass" : "Fail";

console.log(examStatus);}
// Output: Pass


// ======================================================
// 3. CHECK EVEN OR ODD
// ======================================================

let number = 7;

let evenOdd = number % 2 === 0 ? "Even" : "Odd";

console.log(evenOdd);
// Output: Odd

// Explanation:
// number % 2 gives the remainder.
// If remainder is 0 -> Even.
// Otherwise -> Odd.


// ======================================================
// 4. CHECK POSITIVE OR NEGATIVE
// ======================================================

let value = -10;

let check = value >= 0 ? "Positive" : "Negative";

console.log(check);
// Output: Negative

// Note:
// This example classifies zero as Positive.
// For accurate classification, handle zero separately.


// ======================================================
// 5. NESTED TERNARY OPERATOR
// ======================================================

// A ternary operator inside another ternary operator.

let score = 85;

let grade =
    score >= 90 ? "A" :
    score >= 75 ? "B" :
    score >= 60 ? "C" :
    score >= 40 ? "D" : "F";

console.log(grade);
// Output: B

// Explanation:
// First condition: 85 >= 90 -> false
// Second condition: 85 >= 75 -> true
// Result: B

// JavaScript evaluates from left to right through
// the conditional choices until one condition is true.


// ======================================================
// 6. TERNARY WITH LOGICAL OPERATORS
// ======================================================

let userAge = 21;
let hasID = true;

let entry =
    userAge >= 18 && hasID
        ? "Entry Allowed"
        : "Entry Denied";

console.log(entry);
// Output: Entry Allowed

// Explanation:
// Both conditions must be true because of &&.


// ======================================================
// 7. TERNARY WITH STRING COMPARISON
// ======================================================

let username = "Abhiraj";

let message =
    username === "Abhiraj"
        ? "Welcome Back!"
        : "Unknown User";

console.log(message);
// Output: Welcome Back!


// ======================================================
// 8. TERNARY WITH NUMBER COMPARISON
// ======================================================

let a = 50;
let b = 30;

let greatest = a > b ? a : b;

console.log(greatest);
// Output: 50

// Explanation:
// If a is greater than b, return a.
// Otherwise, return b.


// ======================================================
// 9. CHECK TRUTHY OR FALSY VALUE
// ======================================================

let username2 = "";

let userResult = username2 ? "User Exists" : "No User";

console.log(userResult);
// Output: No User

// Explanation:
// Empty string ("") is a falsy value.
// Therefore, the false expression executes.


// ======================================================
// 10. TERNARY WITH FUNCTION CALL
// ======================================================

let isLoggedIn = true;

function welcome() {
    return "Welcome to Dashboard";
}

function login() {
    return "Please Login";
}

let dashboard = isLoggedIn ? welcome() : login();

console.log(dashboard);
// Output: Welcome to Dashboard


// ======================================================
// 11. TERNARY WITH TEMPLATE LITERALS
// ======================================================

let person = "Abhiraj";
let personAge = 21;

let intro =
    personAge >= 18
        ? `${person} is an adult.`
        : `${person} is a minor.`;

console.log(intro);
// Output: Abhiraj is an adult.


// ======================================================
// 12. MULTIPLE CONDITIONS
// ======================================================

let temperature = 35;

let weather =
    temperature > 40 ? "Very Hot" :
    temperature > 30 ? "Hot" :
    temperature > 20 ? "Pleasant" :
    "Cold";

console.log(weather);
// Output: Hot


// ======================================================
// 13. TERNARY RETURNING BOOLEAN
// ======================================================

let x = 10;

let answer = x > 5 ? true : false;

console.log(answer);
// Output: true

// Better approach:
// You don't need a ternary here.
// Just write: let answer = x > 5;


// ======================================================
// 14. TERNARY INSIDE CONSOLE.LOG()
// ======================================================

let balance = 500;

console.log(balance >= 1000 ? "Rich" : "Keep Saving");
// Output: Keep Saving


// ======================================================
// 15. PRACTICAL EXAMPLE: PLACEMENT ELIGIBILITY
// ======================================================

let cgpa = 7.9;
let backlogs = 0;

let eligibility =
    cgpa >= 7.0 && backlogs === 0
        ? "Eligible for Placement"
        : "Not Eligible for Placement";

console.log(eligibility);
// Output: Eligible for Placement


/*
========================================================
IMPORTANT POINTS TO REMEMBER
========================================================

1. Ternary operator is also called conditional operator.

2. It contains three operands:
   condition ? trueExpression : falseExpression

3. It returns a value.

4. It can replace simple if-else statements.

5. Nested ternary operators are possible, but excessive
   nesting makes code difficult to read.

6. Prefer if-else for complex conditions.

7. Ternary operator does not mean that both expressions
   execute. Only the selected expression executes.

========================================================
*/
