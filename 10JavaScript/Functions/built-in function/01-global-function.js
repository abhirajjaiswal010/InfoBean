/*
====================================================
01. JAVASCRIPT GLOBAL FUNCTIONS
====================================================

Definition:
Global functions are built-in functions available
globally in JavaScript. We can use them without
creating an object or importing a library.

They are useful for:
1. Type conversion
2. Parsing strings into numbers
3. Checking numeric values
4. Encoding and decoding URLs

====================================================
1. parseInt()
====================================================

Definition:
Converts a string into an integer.

Syntax:
parseInt(value, radix);

*/

console.log(parseInt("100")); // 100
console.log(parseInt("42px")); // 42
console.log(parseInt("10.99")); // 10
console.log(parseInt("101", 2)); // 5 (Binary to Decimal)

/*
====================================================
2. parseFloat()
====================================================

Definition:
Converts a string into a floating-point number.
*/

console.log(parseFloat("10.50")); // 10.5
console.log(parseFloat("25.75px")); // 25.75
console.log(parseFloat("42")); // 42
console.log(parseFloat("hello")); // NaN

/*
====================================================
3. isNaN()
====================================================

Definition:
Checks whether a value becomes NaN after conversion
to a number.

Returns:
true  -> If converted value is NaN
false -> Otherwise
*/

console.log(isNaN("hello")); // true
console.log(isNaN("100")); // false
console.log(isNaN(50)); // false

/*
====================================================
4. isFinite()
====================================================

Definition:
Checks whether a value becomes a finite number
after type conversion.
*/

console.log(isFinite(100)); // true
console.log(isFinite("200")); // true
console.log(isFinite(Infinity)); // false
console.log(isFinite(NaN)); // false

/*
====================================================
5. Number()
====================================================

Definition:
Converts a value into a number.
*/

console.log(Number("100")); // 100
console.log(Number("10.5")); // 10.5
console.log(Number("Hello")); // NaN
console.log(Number(true)); // 1
console.log(Number(false)); // 0
console.log(Number("")); // 0

/*
====================================================
6. String()
====================================================

Definition:
Converts a value into a string.
*/

console.log(String(100)); // "100"
console.log(String(true)); // "true"
console.log(String(null)); // "null"
console.log(String(undefined)); // "undefined"

/*
====================================================
7. Boolean()
====================================================

Definition:
Converts a value into a Boolean.

Truthy values -> true
Falsy values  -> false
*/

console.log(Boolean(1)); // true
console.log(Boolean("Hello")); // true
console.log(Boolean([])); // true
console.log(Boolean({})); // true

console.log(Boolean(0)); // false
console.log(Boolean("")); // false
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false

/*
====================================================
8. BigInt()
====================================================

Definition:
Converts an integer value into BigInt.

Useful for integers larger than Number's safe range.
*/

console.log(BigInt(100)); // 100n
console.log(BigInt("9007199254740993")); // 9007199254740993n

// BigInt and Number cannot be mixed directly.
// console.log(10n + 10); // TypeError

/*
====================================================
9. encodeURI() and decodeURI()
====================================================

Definition:
encodeURI() encodes a complete URI.
decodeURI() decodes an encoded URI.
*/

let url = "https://example.com/my page";

let encodedURL = encodeURI(url);

console.log(encodedURL);
// https://example.com/my%20page

console.log(decodeURI(encodedURL));
// https://example.com/my page

/*
====================================================
10. encodeURIComponent() and
    decodeURIComponent()
====================================================

Definition:
These functions encode/decode individual
URI components, such as query parameter values.
*/

let search = "JavaScript & Python";

let encodedSearch = encodeURIComponent(search);

console.log(encodedSearch);
// JavaScript%20%26%20Python

console.log(decodeURIComponent(encodedSearch));
// JavaScript & Python

/*
====================================================
IMPORTANT: GLOBAL isNaN vs Number.isNaN
====================================================

Global isNaN() performs type conversion first.
Number.isNaN() does not perform type conversion.
*/

console.log(isNaN("Hello")); // true
console.log(Number.isNaN("Hello")); // false

console.log(Number.isNaN(NaN)); // true

/*
====================================================
IMPORTANT: GLOBAL isFinite vs Number.isFinite
====================================================
*/

console.log(isFinite("100")); // true
console.log(Number.isFinite("100")); // false

console.log(Number.isFinite(100)); // true

/*
====================================================
IMPORTANT POINTS
====================================================

1. parseInt() extracts an integer from the beginning.
2. parseFloat() extracts a decimal number.
3. Number() converts the entire value.
4. String() converts a value into a string.
5. Boolean() checks truthiness through conversion.
6. BigInt() supports large integer values.
7. Always provide radix when using parseInt()
   for a specific number system.
8. Avoid eval() in production code because it
   can execute arbitrary JavaScript code.

====================================================
INTERVIEW QUESTIONS
====================================================

Q1. Difference between parseInt() and Number()?

Answer:
parseInt("25px") returns 25.
Number("25px") returns NaN.

Q2. Difference between isNaN() and Number.isNaN()?

Answer:
isNaN() performs type conversion.
Number.isNaN() checks the value without conversion.

Q3. What is the output of Boolean([])?

Answer:
true, because an empty array is truthy.

Q4. What is BigInt?

Answer:
A primitive data type used to represent
integers beyond Number.MAX_SAFE_INTEGER.

====================================================
END OF GLOBAL FUNCTIONS
====================================================
*/
