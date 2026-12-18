
/*
=================================================
16. RECURSIVE FUNCTION
=================================================

Definition:
A function that calls itself is called
a Recursive Function.

=================================================
1. BASIC RECURSION
=================================================
*/

function count(num) {

    if (num === 0) {
        return;
    }

    console.log(num);

    count(num - 1);
}

count(5);

// Output:
// 5
// 4
// 3
// 2
// 1


/*
=================================================
2. RECURSION WITH BASE CONDITION
=================================================
*/

function display(num) {

    if (num <= 0) {
        console.log("Recursion Stopped");
        return;
    }

    console.log(num);

    display(num - 1);
}

display(3);

// Output:
// 3
// 2
// 1
// Recursion Stopped


/*
=================================================
3. FACTORIAL USING RECURSION
=================================================

Factorial:
5! = 5 * 4 * 3 * 2 * 1
   = 120
*/

function factorial(num) {

    if (num === 0 || num === 1) {
        return 1;
    }

    return num * factorial(num - 1);
}

console.log(factorial(5));

// Output:
// 120

/*
Dry Run:

factorial(5)
= 5 * factorial(4)
= 5 * 4 * factorial(3)
= 5 * 4 * 3 * factorial(2)
= 5 * 4 * 3 * 2 * factorial(1)
= 5 * 4 * 3 * 2 * 1
= 120
*/


/*
=================================================
4. SUM OF NATURAL NUMBERS
=================================================

1 + 2 + 3 + 4 + 5 = 15
*/

function sum(num) {

    if (num === 0) {
        return 0;
    }

    return num + sum(num - 1);
}

console.log(sum(5));

// Output:
// 15


/*
=================================================
5. PRINT NUMBERS IN INCREASING ORDER
=================================================
*/

function printNumbers(num) {

    if (num === 0) {
        return;
    }

    printNumbers(num - 1);

    console.log(num);
}

printNumbers(5);

// Output:
// 1
// 2
// 3
// 4
// 5

// Notice: Recursive call happens before console.log.


/*
=================================================
6. POWER OF A NUMBER
=================================================

2^4 = 2 * 2 * 2 * 2 = 16
*/

function power(base, exponent) {

    if (exponent === 0) {
        return 1;
    }

    return base * power(base, exponent - 1);
}

console.log(power(2, 4));

// Output:
// 16


/*
=================================================
7. FIBONACCI USING RECURSION
=================================================

0 1 1 2 3 5 8 13 ...
*/

function fibonacci(num) {

    if (num === 0) {
        return 0;
    }

    if (num === 1) {
        return 1;
    }

    return fibonacci(num - 1) + fibonacci(num - 2);
}

console.log(fibonacci(6));

// Output:
// 8

// Here fibonacci(6) returns the 6th
// Fibonacci number, starting from index 0.


/*
=================================================
8. REVERSE A STRING USING RECURSION
=================================================
*/

function reverseString(str) {

    if (str.length === 0) {
        return "";
    }

    return reverseString(str.slice(1)) + str[0];
}

console.log(reverseString("HELLO"));

// Output:
// OLLEH


/*
=================================================
9. COUNT DIGITS USING RECURSION
=================================================
*/

function countDigits(num) {

    num = Math.abs(num);

    if (num < 10) {
        return 1;
    }

    return 1 + countDigits(Math.floor(num / 10));
}

console.log(countDigits(572049));

// Output:
// 6


/*
=================================================
10. RECURSION WITHOUT BASE CONDITION
=================================================
*/

// WARNING: Do not execute this example.

/*
function infiniteRecursion() {

    console.log("Calling Again");

    infiniteRecursion();
}

infiniteRecursion();

// This eventually causes:
// RangeError: Maximum call stack size exceeded
*/


/*
=================================================
IMPORTANT POINTS
=================================================

1. A recursive function calls itself.
2. Base condition stops recursion.
3. Every recursive call gets its own execution context.
4. JavaScript manages recursive calls using the call stack.
5. Missing or incorrect base conditions can cause
   stack overflow errors.
6. Recursion can sometimes be replaced with loops.
7. JavaScript does not guarantee proper tail-call
   optimization in common runtimes.

=================================================
RECURSION VS LOOP
=================================================

Recursion:
- Function calls itself.
- Uses call stack for each active call.
- Useful for trees and divide-and-conquer problems.

Loop:
- Repeats using for, while, etc.
- Usually uses less call-stack memory.
- Useful for straightforward repetition.

=================================================
INTERVIEW QUESTIONS
=================================================

Q1. What is Recursion?

Ans: A function calling itself.

Q2. What is a Base Condition?

Ans: The condition that stops recursive calls.

Q3. What happens without a Base Condition?

Ans: Recursion may continue until the call stack
is exhausted.

Q4. What is Stack Overflow?

Ans: An error that occurs when the call stack
exceeds its available capacity.

Q5. Can recursion replace loops?

Ans: Yes, many repetitive problems can be solved
using either approach.

Q6. What is Direct Recursion?

Ans: A function directly calls itself.

Q7. What is Indirect Recursion?

Ans: One function calls another function,
which eventually calls the first function.

=================================================
END OF TOPIC
=================================================
*/
