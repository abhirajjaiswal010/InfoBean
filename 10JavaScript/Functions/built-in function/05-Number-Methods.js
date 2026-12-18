
// ====================================================
// 05. JAVASCRIPT NUMBER METHODS
// ====================================================

/*
CONCEPT:
Number methods help us validate, check, and format
numeric values.

JavaScript Number:
- Supports integers and floating-point numbers.
- Uses IEEE 754 double-precision floating-point format.
- Safe integer range is -(2^53 - 1) to +(2^53 - 1).

Syntax:
Number.methodName(value);
number.methodName();
*/


// ====================================================
// 1. Number.isInteger()
// ====================================================

/*
CONCEPT:
Checks whether a value is an integer.

Returns:
true  -> Integer
false -> Not an integer

It does NOT convert strings into numbers.
*/

console.log(Number.isInteger(10));     // true
console.log(Number.isInteger(10.5));   // false
console.log(Number.isInteger("10"));   // false
console.log(Number.isInteger(-5));     // true


// ====================================================
// 2. Number.isNaN()
// ====================================================

/*
CONCEPT:
Checks whether a value is exactly NaN.

Unlike global isNaN(), it does not perform
type conversion first.
*/

console.log(Number.isNaN(NaN));       // true
console.log(Number.isNaN("hello"));   // false
console.log(Number.isNaN(100));       // false


// ====================================================
// 3. Number.isFinite()
// ====================================================

/*
CONCEPT:
Checks whether a value is a finite number.

It does not perform type conversion.
*/

console.log(Number.isFinite(100));       // true
console.log(Number.isFinite(Infinity));  // false
console.log(Number.isFinite(NaN));       // false
console.log(Number.isFinite("100"));     // false


// ====================================================
// 4. Number.isSafeInteger()
// ====================================================

/*
CONCEPT:
Checks whether an integer can be represented
safely and precisely by JavaScript Number.

Safe integer range:
-9007199254740991 to 9007199254740991
*/

console.log(Number.isSafeInteger(100)); 
// true

console.log(Number.isSafeInteger(10.5));
// false

console.log(Number.isSafeInteger(9007199254740991));
// true

console.log(Number.isSafeInteger(9007199254740992));
// false


// ====================================================
// 5. toFixed()
// ====================================================

/*
CONCEPT:
Formats a number using a specified number
of digits after the decimal point.

Returns a STRING, not a number.

Syntax:
number.toFixed(digits);
*/

let price = 99.4567;

console.log(price.toFixed(2)); // "99.46"
console.log(price.toFixed(1)); // "99.5"
console.log(price.toFixed(0)); // "99"


// ====================================================
// 6. toPrecision()
// ====================================================

/*
CONCEPT:
Formats a number to a specified total number
of significant digits.

Returns a STRING.

Syntax:
number.toPrecision(precision);
*/

let value = 123.456;

console.log(value.toPrecision(4)); // "123.5"
console.log(value.toPrecision(3)); // "123"
console.log(value.toPrecision(2)); // "1.2e+2"


// ====================================================
// 7. toString()
// ====================================================

/*
CONCEPT:
Converts a number into a string.

Optional radix:
2  -> Binary
8  -> Octal
10 -> Decimal
16 -> Hexadecimal
*/

let num = 255;

console.log(num.toString());    // "255"
console.log(num.toString(2));   // "11111111"
console.log(num.toString(8));   // "377"
console.log(num.toString(16));  // "ff"


// ====================================================
// 8. Number.parseInt()
// ====================================================

/*
CONCEPT:
Parses a string and returns an integer.

It behaves like global parseInt().
*/

console.log(Number.parseInt("42px")); // 42
console.log(Number.parseInt("10.9")); // 10


// ====================================================
// 9. Number.parseFloat()
// ====================================================

/*
CONCEPT:
Parses a string and returns a floating-point number.

It behaves like global parseFloat().
*/

console.log(Number.parseFloat("25.75px")); // 25.75
console.log(Number.parseFloat("10.5"));    // 10.5


// ====================================================
// 10. Number constants
// ====================================================

/*
CONCEPT:
Number provides useful built-in numeric properties.
*/

console.log(Number.MAX_VALUE);
// Largest finite representable number

console.log(Number.MIN_VALUE);
// Smallest positive representable number

console.log(Number.MAX_SAFE_INTEGER);
// 9007199254740991

console.log(Number.MIN_SAFE_INTEGER);
// -9007199254740991

console.log(Number.POSITIVE_INFINITY);
// Infinity

console.log(Number.NEGATIVE_INFINITY);
// -Infinity

console.log(Number.NaN);
// NaN


// ====================================================
// PRACTICAL PROJECT EXAMPLE
// ====================================================

// Payment amount validation.

function validatePayment(amount) {

    if (!Number.isFinite(amount)) {
        return "Invalid amount";
    }

    if (amount <= 0) {
        return "Amount must be positive";
    }

    if (!Number.isSafeInteger(amount * 100)) {
        return "Amount is too large";
    }

    return "Payment amount is valid";
}

console.log(validatePayment(500));
// Payment amount is valid

console.log(validatePayment(Infinity));
// Invalid amount


// ====================================================
// IMPORTANT INTERVIEW DIFFERENCES
// ====================================================

/*
1. Number.isInteger()
   Checks whether a value is an integer.

2. Number.isSafeInteger()
   Checks whether an integer is within
   JavaScript's safe integer range.

3. Number.isNaN()
   Checks NaN without type coercion.

4. Number.isFinite()
   Checks finite numbers without type coercion.

5. toFixed()
   Controls digits after the decimal point.

6. toPrecision()
   Controls total significant digits.

7. toString()
   Converts a number into a string.

8. Number.parseInt()
   Extracts an integer from a string.

9. Number.parseFloat()
   Extracts a decimal number from a string.

IMPORTANT:
toFixed() returns a string.
For actual financial calculations, avoid relying
on floating-point arithmetic without considering
precision. Integer minor units (such as paise)
or a suitable decimal library are often safer.
*/

// ====================================================
// END OF NUMBER METHODS
// ====================================================
