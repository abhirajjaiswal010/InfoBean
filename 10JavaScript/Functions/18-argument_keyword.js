
/*
====================================================
        ARGUMENTS OBJECT IN JAVASCRIPT
====================================================

CONCEPT:
---------
The arguments object is an array-like object available
inside regular functions.

It contains all arguments passed to a function,
regardless of whether parameters are declared.

Syntax:
    arguments

IMPORTANT:
- Available in regular functions.
- Not available as its own object in arrow functions.
- Stores arguments using indexed properties.
- Has a length property.
- It is not a real array.
*/


// ==================================================
// 1. BASIC ARGUMENTS OBJECT
// ==================================================

function display() {
    console.log(arguments);
}

display(10, 20, 30);

// Output:
// [Arguments] { '0': 10, '1': 20, '2': 30 }


// ==================================================
// 2. ACCESSING ARGUMENTS USING INDEX
// ==================================================

function showDetails() {
    console.log(arguments[0]);
    console.log(arguments[1]);
    console.log(arguments[2]);
}

showDetails("Abhiraj", 21, "Developer");

// Output:
// Abhiraj
// 21
// Developer


// ==================================================
// 3. arguments.length PROPERTY
// ==================================================

/*
CONCEPT:
Returns the total number of arguments passed
during the function call.
*/

function countArguments() {
    console.log(arguments.length);
}

countArguments(10, 20, 30, 40);

// Output:
// 4


// ==================================================
// 4. ITERATING ARGUMENTS USING FOR LOOP
// ==================================================

function printValues() {
    for (let i = 0; i < arguments.length; i++) {
        console.log(arguments[i]);
    }
}

printValues(100, 200, 300);

// Output:
// 100
// 200
// 300


// ==================================================
// 5. CONVERTING ARGUMENTS INTO AN ARRAY
// ==================================================

/*
CONCEPT:
arguments is array-like, so it does not directly
support normal array methods like map() and filter().

Array.from() converts it into a real array.
*/

function convertToArray() {
    const values = Array.from(arguments);

    console.log(Array.isArray(values));
    console.log(values);
}

convertToArray(10, 20, 30);

// Output:
// true
// [10, 20, 30]


// ==================================================
// 6. USING ARGUMENTS WITH REDUCE()
// ==================================================

function calculateTotal() {
    const numbers = Array.from(arguments);

    const total = numbers.reduce((sum, num) => {
        return sum + num;
    }, 0);

    console.log(total);
}

calculateTotal(10, 20, 30, 40);

// Output:
// 100


// ==================================================
// 7. ARGUMENTS WITH DECLARED PARAMETERS
// ==================================================

/*
CONCEPT:
arguments stores all passed arguments,
not just the declared parameters.
*/

function details(name, age) {
    console.log(name);
    console.log(age);
    console.log(arguments.length);
    console.log(arguments[2]);
}

details("Abhiraj", 21, "Indore");

// Output:
// Abhiraj
// 21
// 3
// Indore


// ==================================================
// 8. ARGUMENTS OBJECT IN ARROW FUNCTIONS
// ==================================================

/*
IMPORTANT:
Arrow functions do not have their own arguments object.

Use rest parameters (...args) instead.
*/

// const show = () => {
//     console.log(arguments);
// };

// show(10, 20);

// This may throw ReferenceError if there is
// no arguments binding in the outer scope.


// ==================================================
// 9. REST PARAMETERS AS A MODERN ALTERNATIVE
// ==================================================

/*
CONCEPT:
Rest parameters collect multiple arguments
into a real array.

They work in both regular and arrow functions.
*/

function displayNumbers(...args) {
    console.log(args);
    console.log(args.length);
    console.log(args.map(num => num * 2));
}

displayNumbers(10, 20, 30);

// Output:
// [10, 20, 30]
// 3
// [20, 40, 60]


// ==================================================
// 10. IMPORTANT PROPERTIES OF ARGUMENTS
// ==================================================

function properties() {
    console.log(arguments.length);
    console.log(arguments[0]);
    console.log(arguments[1]);
    console.log(Array.isArray(arguments));
}

properties("JavaScript", "Python");

// Output:
// 2
// JavaScript
// Python
// false


/*
====================================================
              QUICK REVISION
====================================================

1. arguments
   -> Access all passed arguments.

2. arguments.length
   -> Returns the number of arguments passed.

3. arguments[index]
   -> Access an argument using its index.

4. Array.from(arguments)
   -> Converts arguments into a real array.

5. Array.isArray(arguments)
   -> Returns false.

6. arguments.callee
   -> Deprecated and not allowed in strict mode.
      Avoid using it.

7. Arrow functions
   -> Do not have their own arguments object.

8. Rest Parameters (...args)
   -> Modern and recommended alternative.

INTERVIEW NOTE:
arguments is an array-like object, not a real array.
It is available in regular functions and contains
all arguments passed during function invocation.
====================================================
*/
