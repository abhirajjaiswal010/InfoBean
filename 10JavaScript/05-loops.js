/*
========================================================
          JAVASCRIPT LOOPS - COMPLETE NOTES
========================================================

 ? WHAT IS A LOOP?
A loop is a programming structure used to execute a
block of code repeatedly until a specified condition
is satisfied or becomes false.

 ? TYPES OF LOOPS:
1. for loop
2. while loop
3. do...while loop
4. for...in loop
5. for...of loop
6. forEach() method

?? Entry Control Loop -> FOR & WHILE
?? Exist Control Loop -> Do ... While 

========================================================
TODO --- 1. FOR LOOP
========================================================

DEFINITION:
A for loop is used when we know how many times
we want to execute a block of code.

SYNTAX:
for (initialization; condition; update) {
    // code
}

WORKING:
1. Initialization executes only once.
2. Condition is checked.
3. If true, code executes.
4. Update executes.
5. Condition is checked again.
6. Loop stops when condition becomes false.

*/

{
  console.log("---- FOR LOOP ----");

  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }

  time;
}

// OUTPUT:
// 1
// 2
// 3
// 4
// 5

{
  for (let i = 20; i >= 1; i = i - 3) {
    console.log(i);
  }
}

// Example 2: Reverse loop

{
  console.log("---- reverses loop ----");

  for (let i = 5; i >= 1; i--) {
    console.log(i);
  }
}

// OUTPUT:
// 5 4 3 2 1

// Example 3: Even numbers

{
  console.log("---- even numbers ----");
  for (let i = 2; i <= 10; i += 2) {
    console.log(i);
  }
}

// OUTPUT:
// 2 4 6 8 10

// Example 4: Sum of numbers

{
  console.log("---- sum of numbers ----");

  let sum = 0;

  for (let i = 1; i <= 5; i++) {
    sum += i;
  }

  console.log("Sum:", sum);

  // OUTPUT: Sum: 15
}

// Example 5: Multiple initialization and update

{
  for (let i = 1, j = 5; i <= 5; i++, j--) {
    console.log(i, j);
  }
}

// OUTPUT:
// 1 5
// 2 4
// 3 3
// 4 2
// 5 1

/*
========================================================
2. WHILE LOOP
========================================================

DEFINITION:
A while loop executes a block of code as long as
its condition remains true.

SYNTAX:
while (condition) {
    // code
    // update
}

IMPORTANT:
Initialization is done outside the loop.
Condition is checked before execution.
Update is generally done inside the loop.

*/

console.log("\n--- WHILE LOOP ---");

let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}

// OUTPUT:
// 1 2 3 4 5

// Example 2: Reverse counting

let count = 5;

while (count >= 1) {
  console.log(count);
  count--;
}

// OUTPUT:
// 5 4 3 2 1

// Example 3: Sum of digits

let number = 1234;
let digitSum = 0;

while (number > 0) {
  let digit = number % 10;
  digitSum += digit;
  number = Math.floor(number / 10);
}

console.log("Digit Sum:", digitSum);

// OUTPUT: Digit Sum: 10

/*
========================================================
TODO ---- 3. DO...WHILE LOOP
========================================================

DEFINITION:
A do...while loop executes the code at least once,
even if the condition is initially false.

SYNTAX:
do {
    // code
} while (condition);

IMPORTANT:
Code executes first.
Condition is checked afterward.

*/

{
  console.log("--- DO WHILE LOOP ---");

  let x = 1;

  do {
    console.log(x);
    x++;
  } while (x <= 5);
}

// OUTPUT:
// 1 2 3 4 5

// Example 2: Condition initially false

{
  let y = 10;

  do {
    console.log("Executed!");
  } while (y < 5);
}

// OUTPUT: Executed!

// WHY?
// do...while executes its body before checking condition.
// Therefore, it executes at least once.

/*
========================================================
4. FOR...IN LOOP
========================================================

DEFINITION:
for...in is used to iterate over enumerable property
keys of an object.

SYNTAX:
for (let key in object) {
    // code
}

IMPORTANT:
It gives KEYS, not directly the values.
Use object[key] to access the value.

*/

console.log("\n--- FOR IN LOOP ---");

const student = {
  name: "Abhiraj",
  age: 21,
  branch: "CSE",
};

for (let key in student) {
  console.log(key, ":", student[key]);
}

// OUTPUT:
// name : Abhiraj
// age : 21
// branch : CSE

// Example 2: Array with for...in

const fruits = ["Apple", "Mango", "Banana"];

for (let index in fruits) {
  console.log(index, fruits[index]);
}

// OUTPUT:
// 0 Apple
// 1 Mango
// 2 Banana

// WHY?
// for...in gives enumerable keys.
// For arrays, these keys are usually string indexes.
// Prefer for...of when you want array values.

/*
========================================================
5. FOR...OF LOOP
========================================================

DEFINITION:
for...of is used to iterate over values of iterable
objects such as arrays, strings, maps and sets.

SYNTAX:
for (let value of iterable) {
    // code
}

IMPORTANT:
It gives VALUES directly, not indexes.

*/

console.log("\n--- FOR OF LOOP ---");

const colors = ["Red", "Green", "Blue"];

for (let color of colors) {
  console.log(color);
}

// OUTPUT:
// Red
// Green
// Blue

// Example 2: String iteration

const name = "ABHI";

for (let character of name) {
  console.log(character);
}

// OUTPUT:
// A
// B
// H
// I

// Example 3: Set iteration

const uniqueNumbers = new Set([10, 20, 20, 30]);

for (let value of uniqueNumbers) {
  console.log(value);
}

// OUTPUT:
// 10
// 20
// 30

// WHY?
// Set stores unique values.

/*
========================================================
6. FOREACH() METHOD
========================================================

DEFINITION:
forEach() is an array method that executes a callback
function once for each array element.

SYNTAX:
array.forEach(function(value, index, array) {
    // code
});

PARAMETERS:
1. value  -> Current element
2. index  -> Current element index
3. array  -> Original array

IMPORTANT:
forEach() is a method, not a loop statement.
It cannot be stopped using break or continue.

*/

console.log("\n--- FOREACH ---");

const numbers = [10, 20, 30, 40];

numbers.forEach(function (value, index) {
  console.log(index, value);
});

// OUTPUT:
// 0 10
// 1 20
// 2 30
// 3 40

// Example 2: Arrow function

numbers.forEach((value) => {
  console.log(value);
});

// OUTPUT:
// 10 20 30 40

// Example 3: Third parameter

numbers.forEach((value, index, array) => {
  console.log(value, index, array.length);
});

// OUTPUT:
// 10 0 4
// 20 1 4
// 30 2 4
// 40 3 4

/*
========================================================
7. BREAK STATEMENT
========================================================

DEFINITION:
break immediately terminates the nearest enclosing loop.

*/

console.log("\n--- BREAK ---");

for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break;
  }

  console.log(i);
}

// OUTPUT:
// 1 2 3 4

// WHY?
// When i becomes 5, break terminates the loop.

/*
========================================================
8. CONTINUE STATEMENT
========================================================

DEFINITION:
continue skips the current iteration and moves
to the next iteration.

*/

console.log("\n--- CONTINUE ---");

for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }

  console.log(i);
}

// OUTPUT:
// 1 2 4 5

// WHY?
// When i is 3, current iteration is skipped.

/*
========================================================
9. NESTED LOOPS
========================================================

DEFINITION:
A loop inside another loop is called a nested loop.

IMPORTANT:
For every outer loop iteration, the inner loop
runs completely.

*/

console.log("\n--- NESTED LOOPS ---");

for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log("i:", i, "j:", j);
  }
}

// OUTPUT:
// i: 1 j: 1
// i: 1 j: 2
// i: 1 j: 3
// i: 2 j: 1
// i: 2 j: 2
// i: 2 j: 3
// i: 3 j: 1
// i: 3 j: 2
// i: 3 j: 3

// Example 2: Multiplication table

for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 10; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
}

/*
========================================================
10. INFINITE LOOP
========================================================

DEFINITION:
A loop that never terminates because its condition
always remains true is called an infinite loop.

*/

// Example 1:

// while (true) {
//     console.log("Infinite loop");
// }

// WHY?
// Condition is always true.
// Uncommenting this code will run continuously.

// Example 2:

// for (;;) {
//     console.log("Infinite loop");
// }

// WHY?
// All three sections of for loop are omitted.
// The condition is treated as true.

// Example 3: Common mistake

// for (let i = 1; i <= 5; i--) {
//     console.log(i);
// }

// WHY?
// i decreases instead of increasing.
// Condition i <= 5 remains true forever.

/*
========================================================
11. LOOP QUIRKY CASES
========================================================
*/

console.log("\n--- QUIRKY CASES ---");

// CASE 1: Empty for loop

for (let i = 1; i <= 3; i++);

console.log("Loop completed");

// OUTPUT: Loop completed

// WHY?
// Semicolon ends the for loop immediately.
// Its body is empty.

// CASE 2: let vs var

for (let i = 0; i < 3; i++) {
  console.log(i);
}

// OUTPUT: 0 1 2

// WHY?
// let is block-scoped.

for (var j = 0; j < 3; j++) {
  console.log(j);
}

console.log(j);

// OUTPUT:
// 0 1 2
// 3

// WHY?
// var is function-scoped, not block-scoped.

// CASE 3: Loop with string counter

for (let i = "1"; i <= "3"; i++) {
  console.log(i);
}

// OUTPUT:
// 1
// 2
// 3

// WHY?
// Relational comparison converts numeric strings
// to numbers. The ++ operator also converts "1"
// into the number 2.

// CASE 4: Increment by 2

for (let i = 1; i <= 10; i += 2) {
  console.log(i);
}

// OUTPUT: 1 3 5 7 9

// WHY?
// Each iteration adds 2.

// CASE 5: No initialization section

let k = 1;

for (; k <= 3; k++) {
  console.log(k);
}

// OUTPUT: 1 2 3

// WHY?
// Initialization can be performed outside the loop.

// CASE 6: No update section

let m = 1;

for (; m <= 3; ) {
  console.log(m);
  m++;
}

// OUTPUT: 1 2 3

// WHY?
// Update can be performed inside the loop.

// CASE 7: Modifying array during forEach

const values = [1, 2, 3];

values.forEach((value) => {
  console.log(value);
  if (value === 1) {
    values.push(4);
  }
});

// OUTPUT:
// 1
// 2
// 3

// WHY?
// forEach captures the array length before iteration.
// Newly added elements beyond that length are not visited.

// CASE 8: for...of with index

const languages = ["Java", "Python", "JavaScript"];

for (const [index, value] of languages.entries()) {
  console.log(index, value);
}

// OUTPUT:
// 0 Java
// 1 Python
// 2 JavaScript

// WHY?
// entries() returns index-value pairs.

// CASE 9: Decrement operator

for (let i = 5; i > 0; --i) {
  console.log(i);
}

// OUTPUT: 5 4 3 2 1

// WHY?
// Pre-decrement decreases i before its value is used.
// In this loop, ++i and i++ would both work
// as update expressions too.

/*
========================================================
12. IMPORTANT DIFFERENCES
========================================================

for:
    Best when iteration count is known.

while:
    Best when repetition depends on a condition.

do...while:
    Best when code must execute at least once.

for...in:
    Iterates over enumerable property keys.

for...of:
    Iterates over iterable values.

forEach:
    Executes a callback for every array element.

break:
    Terminates the nearest enclosing loop.

continue:
    Skips the current iteration.

========================================================
END OF JAVASCRIPT LOOPS NOTES
========================================================
*/
