
/*
=================================================
17. PURE VS IMPURE FUNCTIONS
=================================================

PART 1: PURE FUNCTIONS
=================================================

Definition:
A pure function:
1. Returns the same output for the same input.
2. Does not modify external variables or state.
3. Does not produce external side effects.

=================================================
1. BASIC PURE FUNCTION
=================================================
*/

function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
console.log(add(10, 20));

// Output:
// 30
// 30

// Same input = Same output


/*
=================================================
2. PURE FUNCTION WITH MULTIPLE PARAMETERS
=================================================
*/

function calculateArea(length, width) {
    return length * width;
}

console.log(calculateArea(10, 5));
console.log(calculateArea(4, 3));

// Output:
// 50
// 12


/*
=================================================
3. PURE FUNCTION WITH STRING
=================================================
*/

function greet(name) {
    return "Hello " + name;
}

console.log(greet("Abhiraj"));
console.log(greet("Rahul"));

// Output:
// Hello Abhiraj
// Hello Rahul


/*
=================================================
4. PURE FUNCTION WITH ARRAY
=================================================
*/

function getTotal(numbers) {

    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

let marks = [80, 90, 70];

console.log(getTotal(marks));
console.log(marks);

// Output:
// 240
// [80, 90, 70]

// Original array is not modified.


/*
=================================================
PART 2: IMPURE FUNCTIONS
=================================================
*/

/*
Definition:
An impure function depends on or modifies
external state, or performs side effects.
*/


/*
=================================================
5. IMPURE FUNCTION USING GLOBAL VARIABLE
=================================================
*/

let count = 10;

function increment() {
    count++;
    return count;
}

console.log(increment());
console.log(increment());

// Output:
// 11
// 12

// Function modifies external variable.


/*
=================================================
6. IMPURE FUNCTION WITH RANDOM
=================================================
*/

function generateNumber() {
    return Math.random();
}

console.log(generateNumber());
console.log(generateNumber());

// Output:
// Different random values

// Same input (no arguments) can produce
// different outputs.


/*
=================================================
7. IMPURE FUNCTION WITH DATE
=================================================
*/

function getCurrentTime() {
    return new Date().toLocaleTimeString();
}

console.log(getCurrentTime());

// Output:
// Current time

// Result depends on external time.


/*
=================================================
8. IMPURE FUNCTION MODIFYING ARRAY
=================================================
*/

let numbers = [10, 20, 30];

function addNumber(arr) {

    arr.push(40);

    return arr;
}

console.log(addNumber(numbers));
console.log(numbers);

// Output:
// [10, 20, 30, 40]
// [10, 20, 30, 40]

// Original array is modified.


/*
=================================================
9. IMPURE FUNCTION USING CONSOLE
=================================================
*/

function displayMessage(message) {
    console.log(message);
}

displayMessage("Hello JavaScript");

// Output:
// Hello JavaScript

// Printing to the console is a side effect.
// This function does not return a value.


/*
=================================================
10. CONVERTING IMPURE TO PURE
=================================================
*/

// IMPURE VERSION

let balance = 1000;

function deposit(amount) {
    balance += amount;
    return balance;
}

console.log(deposit(500));

// Output:
// 1500


// PURE VERSION

function calculateBalance(currentBalance, amount) {
    return currentBalance + amount;
}

let newBalance = calculateBalance(1000, 500);

console.log(newBalance);

// Output:
// 1500

// Original balance remains unchanged.


/*
=================================================
11. PURE FUNCTION WITH OBJECT
=================================================
*/

function updateUser(user) {

    return {
        ...user,
        age: user.age + 1
    };
}

let user = {
    name: "Abhiraj",
    age: 21
};

let updatedUser = updateUser(user);

console.log(updatedUser);
console.log(user);

// Output:
// { name: "Abhiraj", age: 22 }
// { name: "Abhiraj", age: 21 }

// Original object is not modified.


/*
=================================================
12. IMPORTANT SIDE EFFECTS
=================================================
*/

/*
Examples of side effects:

1. Modifying global variables.
2. Modifying external arrays or objects.
3. Writing to files.
4. Making API requests.
5. Updating a database.
6. Printing to the console.
7. Changing the DOM.
8. Generating random values.
9. Reading current time.

=================================================
PURE VS IMPURE COMPARISON
=================================================

PURE FUNCTION:
- Same input gives same output.
- No external state modification.
- No side effects.
- Easier to test and debug.

IMPURE FUNCTION:
- May depend on external state.
- May modify external state.
- May perform side effects.
- Output may change with environment.

=================================================
INTERVIEW QUESTIONS
=================================================

Q1. What is a Pure Function?

Ans: A function that returns the same output
for the same input without side effects.

Q2. What is an Impure Function?

Ans: A function that depends on or modifies
external state, or performs side effects.

Q3. Is Math.random() pure?

Ans: No. It produces different values.

Q4. Is Math.max() pure?

Ans: Yes. Same arguments produce the same result
without modifying external state.

Q5. Is console.log() a side effect?

Ans: Yes. It performs external output.

Q6. Why are Pure Functions useful?

Ans:
1. Easy testing
2. Predictable output
3. Easier debugging
4. Better maintainability

Q7. Can a function modify a local variable
and still be pure?

Ans: Yes. Local calculations are allowed
as long as no external state is modified.

=================================================
END OF TOPIC
=================================================
*/
