/*
================================================================================
                       JAVASCRIPT ARRAY ITERATION
================================================================================

? DEFINITION:
Array iteration means accessing and processing array elements one by one.

? WHY ITERATION?
1. Access every element.
2. Perform calculations.
3. Search for specific values.
4. Modify or transform data.
5. Filter and analyze collections.

================================================================================
                         1. FOR LOOP
================================================================================

? DEFINITION:
A for loop executes a block of code repeatedly until a condition becomes false.

? SYNTAX:
for (initialization; condition; increment/decrement) {
    // Code
}

*/

// * Example 1: Basic iteration

let numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

// * Example 2: Print index and value

for (let i = 0; i < numbers.length; i++) {
  console.log("Index:", i, "Value:", numbers[i]);
}

// * Example 3: Reverse iteration

for (let i = numbers.length - 1; i >= 0; i--) {
  console.log(numbers[i]);
}

// ! Advantage:
// Complete control over index and iteration.

// ! Disadvantage:
// Requires manual index management.

/*
================================================================================
                         2. WHILE LOOP
================================================================================

? DEFINITION:
A while loop executes code as long as the given condition is true.

? SYNTAX:
while (condition) {
    // Code
}

*/

let arr1 = [10, 20, 30, 40];

let i = 0;

while (i < arr1.length) {
  console.log(arr1[i]);
  i++;
}

// ! Increment is important.
// Without increment, the loop may become infinite.

/*
================================================================================
                         3. DO-WHILE LOOP
================================================================================

? DEFINITION:
A do-while loop executes the code at least once before checking the condition.

? SYNTAX:
do {
    // Code
} while (condition);

*/

let arr2 = [10, 20, 30];

let j = 0;

do {
  console.log(arr2[j]);
  j++;
} while (j < arr2.length);

// ! IMPORTANT:
// do-while executes at least once,
// even if the condition is initially false.

/*
================================================================================
                         4. FOR...OF LOOP
================================================================================

? DEFINITION:
for...of iterates over the values of an iterable object.

? SYNTAX:
for (let value of array) {
    // Code
}

*/

let fruits = ["Apple", "Mango", "Banana", "Orange"];

// * Access array values

for (let fruit of fruits) {
  console.log(fruit);
}

// * Calculate sum

let marks = [70, 80, 90, 100];

let sum = 0;

for (let mark of marks) {
  sum += mark;
}

console.log("Total:", sum);

// ! IMPORTANT:
// for...of directly gives values, not indexes.

/*
================================================================================
                         5. FOR...IN LOOP
================================================================================

? DEFINITION:
for...in iterates over enumerable property keys of an object.

? SYNTAX:
for (let key in object) {
    // Code
}

*/

let colors = ["Red", "Green", "Blue"];

// * Access array indexes

for (let index in colors) {
  console.log("Index:", index);
  console.log("Value:", colors[index]);
}

// ! IMPORTANT:
// for...in returns property keys as strings.
// Avoid using it for normal array iteration.
// Prefer for...of when you need array values.

/*
================================================================================
                         6. FOREACH() METHOD
================================================================================

? DEFINITION:
forEach() executes a callback function once for each array element.

? SYNTAX:
array.forEach(function(value, index, array) {
    // Code
});

? CALLBACK PARAMETERS:
1. value  = Current element
2. index  = Current index
3. array  = Original array

*/

let students = ["Abhi", "Rahul", "ajay"];

// * Example 1: Basic forEach()

students.forEach(function (student) {
  console.log(student);
});

// * Example 2: Using arrow function

students.forEach((student) => {
  console.log(student);
});

// * Example 3: Access index and value

students.forEach((student, index) => {
  console.log(index, student);
});

// * Example 4: Access all callback parameters

students.forEach((value, index, array) => {
  console.log("Value:", value);
  console.log("Index:", index);
  console.log("Array:", array);
});

// ! IMPORTANT PROPERTIES:
// 1. forEach() returns undefined.
// 2. It does not create a new array.
// 3. It cannot be stopped using break.
// 4. return only exits the current callback.
// 5. It is useful for performing actions on elements.

/*
================================================================================
                         7. MAP() METHOD
================================================================================

? DEFINITION:
map() creates a new array by applying a callback function
to every element of the original array.

? SYNTAX:
array.map((value, index, array) => {
    return newValue;
});

*/

let prices = [100, 200, 300, 400];

// * Double every element

let doubled = prices.map((price) => {
  return price * 2;
});

console.log(doubled);

// * Add GST (18%)

let gstPrices = prices.map((price) => {
  return price + (price * 18) / 100;
});

console.log(gstPrices);

// ! IMPORTANT:
// map() returns a new array.
// Original array remains unchanged unless callback modifies
// referenced objects or other external data.

/*
================================================================================
                         8. FILTER() METHOD
================================================================================

? DEFINITION:
filter() creates a new array containing elements
that satisfy a given condition.

? SYNTAX:
array.filter((value) => {
    return condition;
});

*/

let ages = [12, 18, 21, 15, 25, 30];

// * Find adults

let adults = ages.filter((age) => {
  return age >= 18;
});

console.log(adults);

// * Find even numbers

let nums = [1, 2, 3, 4, 5, 6];

let evenNumbers = nums.filter((num) => num % 2 === 0);

console.log(evenNumbers);

// ! IMPORTANT:
// filter() returns a new array.
// Only elements satisfying the condition are included.

/*
================================================================================
                         9. REDUCE() METHOD
================================================================================

? DEFINITION:
reduce() processes array elements and combines them into
a single accumulated result.

? SYNTAX:
array.reduce((accumulator, currentValue) => {
    return updatedAccumulator;
}, initialValue);

? PARAMETERS:
1. accumulator = Stores accumulated result.
2. currentValue = Current element.
3. initialValue = Starting value of accumulator.

*/

let expenses = [100, 200, 300, 400];

// * Calculate total

let total = expenses.reduce((acc, current) => {
  return acc + current;
}, 0);

console.log(total);

// * Find maximum value

let max = expenses.reduce((acc, current) => {
  return current > acc ? current : acc;
}, expenses[0]);

console.log(max);

// ! IMPORTANT:
// reduce() returns a single accumulated result.
// The result can be a number, string, object, or array.

/*
================================================================================
                         10. BREAK AND CONTINUE
================================================================================

? BREAK:
Stops the entire loop immediately.

? CONTINUE:
Skips the current iteration and moves to the next iteration.

*/

// * Break example

let values = [10, 20, 30, 40, 50];

for (let value of values) {
  if (value === 30) {
    break;
  }

  console.log(value);
}

// Output: 10, 20

// * Continue example

for (let value of values) {
  if (value === 30) {
    continue;
  }

  console.log(value);
}

// Output: 10, 20, 40, 50

/*
================================================================================
                         11. SOME() METHOD
================================================================================

? DEFINITION:
some() checks whether at least one element satisfies a condition.

? RETURN:
true or false.

*/

let numbers2 = [10, 20, 30, 40];

let checkSome = numbers2.some((num) => num > 25);

console.log(checkSome); // true

/*
================================================================================
                         12. EVERY() METHOD
================================================================================

? DEFINITION:
every() checks whether all elements satisfy a condition.

? RETURN:
true or false.

*/

let numbers3 = [10, 20, 30, 40];

let checkEvery = numbers3.every((num) => num > 5);

console.log(checkEvery); // true

/*
================================================================================
                         13. FIND() METHOD
================================================================================

? DEFINITION:
find() returns the first element that satisfies a condition.

*/

let data = [10, 20, 30, 40, 50];

let found = data.find((num) => num > 25);

console.log(found); // 30

// ! Returns undefined if no element matches.

/*
================================================================================
                         14. FINDINDEX() METHOD
================================================================================

? DEFINITION:
findIndex() returns the index of the first element
that satisfies a condition.

*/

let data2 = [10, 20, 30, 40, 50];

let foundIndex = data2.findIndex((num) => num > 25);

console.log(foundIndex); // 2

// ! Returns -1 if no element matches.

/*
================================================================================
                         15. KEYS(), VALUES(), ENTRIES()
================================================================================

? keys():
Returns an iterator containing array indexes.

? values():
Returns an iterator containing array values.

? entries():
Returns an iterator containing [index, value] pairs.

*/

let subjects = ["Java", "Python", "JavaScript"];

// * keys()

for (let key of subjects.keys()) {
  console.log(key);
}

// * values()

for (let value of subjects.values()) {
  console.log(value);
}

// * entries()

for (let [index, value] of subjects.entries()) {
  console.log(index, value);
}

/*
================================================================================
                         16. IMPORTANT COMPARISON
================================================================================

| Method       | Return Value       | New Array |
|--------------|--------------------|-----------|
| for          | Depends on code    | No        |
| for...of     | Depends on code    | No        |
| for...in     | Depends on code    | No        |
| forEach()    | undefined          | No        |
| map()        | Transformed array  | Yes       |
| filter()     | Filtered array     | Yes       |
| reduce()     | Accumulated result | No        |
| find()       | First matching     | No        |
| findIndex()  | Matching index     | No        |
| some()       | Boolean            | No        |
| every()      | Boolean            | No        |

================================================================================
                         17. INTERVIEW POINTS
================================================================================

! 1. for...of iterates over values.
! 2. for...in iterates over enumerable property keys.
! 3. forEach() returns undefined.
! 4. map() returns a new array.
! 5. filter() returns a new filtered array.
! 6. reduce() returns an accumulated result.
! 7. forEach() cannot be stopped with break.
! 8. for...of supports break and continue.
! 9. some() checks whether at least one element passes.
! 10. every() checks whether all elements pass.
! 11. find() returns the first matching element.
! 12. findIndex() returns the first matching index.

================================================================================
                         END OF ARRAY ITERATION
================================================================================
*/
