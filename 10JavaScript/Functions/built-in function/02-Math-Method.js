
// ====================================================
// 02. JAVASCRIPT MATH METHODS
// ====================================================

/*
Definition:
Math is a built-in JavaScript object that provides
properties and methods for mathematical operations.

Syntax:
Math.methodName(value);
*/

// ====================================================
// 1. Math.abs()
// ====================================================
// Returns the absolute (positive) value.

console.log(Math.abs(-15)); // 15
console.log(Math.abs(10));  // 10


// ====================================================
// 2. Math.round()
// ====================================================
// Rounds to the nearest integer.
/*          - Rounds to the nearest integer.
            - Decimal .5 or greater rounds towards +Infinity.
            - Decimal less than .5 rounds towards lower integer. */

console.log(Math.round(4.4)); // 4
console.log(Math.round(4.5)); // 5
console.log(Math.round(4.8)); // 5


// ====================================================
// 3. Math.ceil()
// ====================================================
// Rounds UP to the next integer.
/*          - Always rounds towards +Infinity.
            - Moves to the next greater integer. */

console.log(Math.ceil(4.1)); // 5
console.log(Math.ceil(4.9)); // 5
console.log(Math.ceil(-4.1)); // -4


// ====================================================
// 4. Math.floor()
// ====================================================
// Rounds DOWN to the previous integer.
/* 
   - Always rounds towards -Infinity.
   - Moves to the next smaller integer. */

console.log(Math.floor(4.9));  // 4
console.log(Math.floor(4.1));  // 4
console.log(Math.floor(-4.1)); // -5


// ====================================================
// 5. Math.trunc()
// ====================================================
// Removes the decimal part without rounding.

/*    
   - Removes the decimal part.
   - Does not perform rounding.
   - Moves towards zero. */

console.log(Math.trunc(4.9));  // 4
console.log(Math.trunc(-4.9)); // -4


// ====================================================
// 6. Math.max()
// ====================================================
// Returns the largest value.

console.log(Math.max(10, 20, 5)); // 20


// ====================================================
// 7. Math.min()
// ====================================================
// Returns the smallest value.

console.log(Math.min(10, 20, 5)); // 5


// ====================================================
// 8. Math.pow()
// ====================================================
// Returns a number raised to a power.

console.log(Math.pow(2, 3)); // 8
console.log(Math.pow(5, 2)); // 25

// Modern alternative:
console.log(2 ** 3); // 8


// ====================================================
// 9. Math.sqrt()
// ====================================================
// Returns the square root.

console.log(Math.sqrt(25)); // 5
console.log(Math.sqrt(64)); // 8


// ====================================================
// 10. Math.cbrt()
// ====================================================
// Returns the cube root.

console.log(Math.cbrt(27));  // 3
console.log(Math.cbrt(125)); // 5


// ====================================================
// 11. Math.random()
// ====================================================
// Returns a random number greater than or equal to 0
// and less than 1.

console.log(Math.random());

// Random integer between 1 and 10 (inclusive).
let randomNumber = Math.floor(Math.random() * 10) + 1;
console.log(randomNumber);


// ====================================================
// 12. Math.sign()
// ====================================================
// Returns the sign of a number:
// 1  -> positive
// -1 -> negative
// 0  -> zero
// -0 -> negative zero
// NaN -> NaN

console.log(Math.sign(10));  // 1
console.log(Math.sign(-10)); // -1
console.log(Math.sign(0));   // 0


// ====================================================
// 13. Math.hypot()
// ====================================================
// Returns the square root of the sum of squares.

console.log(Math.hypot(3, 4)); // 5

// Useful for calculating distance.


/*
====================================================
14. Math.PI
====================================================

Definition:
Returns the mathematical value of PI.
*/

console.log(Math.PI); // Approximately 3.14159


/*
====================================================
15. Math.E
====================================================

Definition:
Returns Euler's number.
*/

console.log(Math.E); // Approximately 2.71828


// ====================================================
// PRACTICAL EXAMPLES
// ====================================================

// Example 1: Calculate discount price.

let price = 999;
let discount = 15;

let discountAmount = price * discount / 100;
let finalPrice = price - discountAmount;

console.log(Math.round(finalPrice)); // 849


// Example 2: Calculate distance between two points.

let x1 = 2;
let y1 = 3;

let x2 = 5;
let y2 = 7;

let distance = Math.hypot(x2 - x1, y2 - y1);

console.log(distance); // 5


/*
====================================================
IMPORTANT DIFFERENCES
====================================================

Math.round() -> Nearest integer
Math.ceil()  -> Rounds upward
Math.floor() -> Rounds downward
Math.trunc() -> Removes decimal part

Math.max()   -> Largest value
Math.min()   -> Smallest value

====================================================
INTERVIEW QUESTIONS
====================================================

Q1. Difference between ceil() and floor()?

Answer:
ceil() rounds toward positive infinity.
floor() rounds toward negative infinity.

Q2. Difference between floor() and trunc()?

Answer:
floor(-4.8) = -5
trunc(-4.8) = -4

Q3. What is the range of Math.random()?

Answer:
0 <= Math.random() < 1

Q4. How do you generate a random integer
between 1 and 100?

Answer:
Math.floor(Math.random() * 100) + 1

Q5. Is Math a function?

Answer:
No. Math is a built-in object containing
mathematical properties and methods.

====================================================
END OF MATH METHODS
====================================================
*/
