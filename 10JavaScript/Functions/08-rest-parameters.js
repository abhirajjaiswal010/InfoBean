
/*
====================================================
              JAVASCRIPT REST PARAMETERS
====================================================

1. DEFINITION
--------------

Rest Parameters allow a function to accept
multiple arguments and collect them into
a single array.

They use three dots (...).

Introduced in ES6 (2015).



2. SYNTAX
----------

function functionName(...parameter) {
    // Function body
}


3. BASIC EXAMPLE
-----------------
*/

function add(...numbers) {
    console.log(numbers);
}

add(10, 20, 30, 40);

// Output:
// [10, 20, 30, 40]


/*
4. REST PARAMETER WITH LOOP
-----------------------------
We can use a loop to access all collected values.
*/

function displayNumbers(...numbers) {
    for (let num of numbers) {
        console.log(num);
    }
}

displayNumbers(10, 20, 30);

// Output:
// 10
// 20
// 30


/*
5. REST PARAMETER WITH REDUCE
-------------------------------
Calculate the total of multiple arguments.
*/

function calculateTotal(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(calculateTotal(10, 20, 30));
console.log(calculateTotal(5, 10, 15, 20));

// Output:
// 60
// 50


/*
6. REST PARAMETER WITH NORMAL PARAMETERS
-------------------------------------------
Rest collects all remaining arguments.
*/

function student(name, age, ...skills) {
    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Skills:", skills);
}

student("Abhiraj", 21, "JavaScript", "Python", "Java");

// Output:
// Name: Abhiraj
// Age: 21
// Skills: [ 'JavaScript', 'Python', 'Java' ]


/*
7. REST PARAMETER WITH ARRAY METHODS
--------------------------------------
*/

function getEvenNumbers(...numbers) {
    return numbers.filter(num => num % 2 === 0);
}

console.log(getEvenNumbers(1, 2, 3, 4, 5, 6));

// Output:
// [2, 4, 6]


/*
8. REST PARAMETER WITH ARROW FUNCTION
---------------------------------------
*/

const multiply = (...numbers) => {
    return numbers.reduce((result, num) => result * num, 1);
};

console.log(multiply(2, 3, 4));

// Output:
// 24


/*
9. REST PARAMETER MUST BE LAST
--------------------------------
The rest parameter must be the last parameter
in a function definition.
*/

function calculate(a, b, ...remaining) {
    console.log(a);
    console.log(b);
    console.log(remaining);
}

calculate(10, 20, 30, 40, 50);

// Output:
// 10
// 20
// [30, 40, 50]


/*
10. REST PARAMETER CANNOT HAVE A TRAILING PARAMETER
-----------------------------------------------------
The following syntax is invalid.

function test(...numbers, last) {}

Reason:
Rest parameter must be the last parameter.
*/


/*
11. REST PARAMETER WITH ZERO ARGUMENTS
----------------------------------------
If no remaining arguments are passed,
the rest parameter becomes an empty array.
*/

function show(...values) {
    console.log(values);
    console.log(values.length);
}

show();

// Output:
// []
// 0


/*
12. REST PARAMETERS VS ARGUMENTS OBJECT
-----------------------------------------

Rest Parameters:
- Collect arguments into a real array.
- Can use array methods directly.
- Available in normal and arrow functions.
- Must be the last parameter.

Arguments Object:
- Array-like object.
- Not a real array.
- Available in ordinary functions.
- Not available as an own object in arrow functions.
*/

function compare(...values) {
    console.log(Array.isArray(values));
}

compare(10, 20, 30);

// Output:
// true


/*
13. REST PARAMETERS VS SPREAD SYNTAX
--------------------------------------

REST:
Collects multiple values into an array.

SPREAD:
Expands an iterable or suitable object
into individual values or properties.
*/

// Rest example
function collect(...items) {
    console.log(items);
}

collect(1, 2, 3);

// Output: [1, 2, 3]


// Spread example
let numbers = [10, 20, 30];

console.log(...numbers);

// Output:
// 10 20 30


/*
14. IMPORTANT PROPERTIES
-------------------------

1. Introduced in ES6.
2. Uses three dots (...).
3. Collects remaining arguments into an array.
4. Creates a real array.
5. Supports array methods.
6. Can collect zero or more arguments.
7. Must be the last function parameter.
8. Only one rest parameter is allowed.
9. Works with normal and arrow functions.


15. INTERVIEW QUESTIONS
-------------------------

Q1. What are rest parameters?
    They collect remaining arguments into an array.

Q2. Which symbol is used?
    Three dots (...).

Q3. Is a rest parameter a real array?
    Yes.

Q4. Can we use map(), filter() and reduce()
    on a rest parameter?
    Yes.

Q5. Can we use multiple rest parameters?
    No.

Q6. Can a parameter come after a rest parameter?
    No.

Q7. What happens if no arguments are passed?
    It becomes an empty array.

Q8. What is the difference between rest
    and spread?
    Rest collects values; spread expands values.

====================================================
                    END
====================================================
*/


{
    function display(){
        console.log(arguments);
        console.log(arguments[0]);
        console.log(arguments[1]);
        
    }

    display("deepika",30,"java","indore")

}