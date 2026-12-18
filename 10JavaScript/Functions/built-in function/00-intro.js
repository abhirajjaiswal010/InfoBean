
/*
=========================================================
        JAVASCRIPT BUILT-IN FUNCTIONS
=========================================================

1. INTRODUCTION
---------------------------------------------------------

Built-in functions are predefined functions provided
by JavaScript or its runtime environment.

We can use these functions without creating them
ourselves.

Examples:
- parseInt()
- parseFloat()
- isNaN()
- Number()
- String()
- setTimeout()

=========================================================
2. WHY DO WE USE BUILT-IN FUNCTIONS?
=========================================================

1. Reduce code repetition.
2. Perform common operations easily.
3. Convert data types.
4. Perform mathematical calculations.
5. Manipulate strings and arrays.
6. Work with dates and objects.
7. Handle browser interactions.

=========================================================
3. TYPES OF BUILT-IN FUNCTIONS AND METHODS
=========================================================

1. Global Functions
   Example: parseInt(), isNaN(), isFinite()

2. Math Methods
   Example: Math.abs(), Math.round(), Math.max()

3. String Methods
   Example: toUpperCase(), slice(), includes()

4. Array Methods
   Example: map(), filter(), reduce()

5. Number Methods
   Example: toFixed(), Number.isInteger()

6. Object Methods
   Example: Object.keys(), Object.values()

7. JSON Methods
   Example: JSON.parse(), JSON.stringify()

8. Date Methods
   Example: getDate(), getFullYear()

9. Browser APIs
   Example: alert(), prompt(), setTimeout()

10. Console Methods
    Example: console.log(), console.table()


=========================================================
4. BUILT-IN FUNCTION VS USER-DEFINED FUNCTION
=========================================================
*/

// BUILT-IN FUNCTION

let num = "100";

console.log(Number(num));

// Output: 100


// USER-DEFINED FUNCTION

function add(a, b) {
    return a + b;
}

console.log(add(10, 20));

// Output: 30


/*
=========================================================
5. FUNCTION VS METHOD
=========================================================
*/

// BUILT-IN GLOBAL FUNCTION

console.log(parseInt("123"));

// Output: 123


// OBJECT METHOD

console.log(Math.round(12.7));

// Output: 13


// STRING METHOD

let name = "abhiraj";

console.log(name.toUpperCase());

// Output: ABHIRAJ


/*
=========================================================
6. IMPORTANT TERMINOLOGY
=========================================================

BUILT-IN FUNCTION:
A predefined function provided by JavaScript
or its runtime environment.

METHOD:
A function accessed through an object or value.

GLOBAL FUNCTION:
A function available directly without an object.

STATIC METHOD:
A method called using a class or constructor.
Example: Array.isArray()

INSTANCE METHOD:
A method called on an individual value or object.
Example: "hello".toUpperCase()

BROWSER API:
A feature provided by the browser environment.
Example: alert(), setTimeout()


=========================================================
7. IMPORTANT INTERVIEW QUESTIONS
=========================================================

Q1. What are Built-in Functions?

Ans:
Predefined functions provided by JavaScript
or its runtime environment.

Q2. What is the difference between Built-in
    and User-defined Functions?

Ans:
Built-in functions are already provided.
User-defined functions are created by developers.

Q3. Is Math.round() a function or a method?

Ans:
It is a static method of the Math object.

Q4. Is parseInt() a global function?

Ans:
Yes.

Q5. Is alert() a JavaScript language built-in?

Ans:
No. It is provided by the browser environment.

Q6. What is the difference between a Function
    and a Method?

Ans:
A method is a function accessed through
an object or value.


=========================================================
END OF INTRODUCTION
=========================================================
*/
