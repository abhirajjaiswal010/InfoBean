/*
==================================================
       JAVASCRIPT NUMBER DATA TYPE
       IEEE 754 DOUBLE-PRECISION FLOATING POINT
==================================================

Definition:
JavaScript uses 64-bit floating-point numbers
(IEEE 754) for its standard Number data type.

It does not have separate integer and float
data types.

==================================================
1. BASIC NUMBER
==================================================
*/

let a = 100;
let b = 10.5;
let c = -50;

console.log(a);
console.log(b);
console.log(c);

console.log(typeof a);
console.log(typeof b);

/*
Output:
100
10.5
-50
number
number
*/

/*
==================================================
2. SAFE INTEGER RANGE
==================================================
*/

console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER);

console.log(Number.isSafeInteger(100));
console.log(Number.isSafeInteger(9007199254740992));

/*
Output:
-9007199254740991
9007199254740991
true
false
*/

/*
==================================================
3. INTEGER PRECISION LOSS
==================================================
*/

let x = 9007199254740991;

console.log(x + 1);
console.log(x + 2);

/*
Output:
9007199254740992
9007199254740992

Reason:
Beyond the safe integer range,
JavaScript may lose integer precision.
*/

/*
==================================================
4. FLOATING-POINT PRECISION QUIRK
==================================================
*/

let num1 = 0.1;
let num2 = 0.2;

console.log(num1 + num2);
console.log(num1 + num2 === 0.3);

/*
Output:
0.30000000000000004
false

Reason:
Some decimal fractions cannot be
represented exactly in binary.
*/

/*
==================================================
5. FLOATING-POINT COMPARISON SOLUTION
==================================================
*/

let result = 0.1 + 0.2;

console.log(Math.abs(result - 0.3) < 0.000001);

/*
Output:
true

Reason:
Use a small tolerance when comparing
floating-point values.
*/

/*
==================================================
6. INFINITY AND -INFINITY
==================================================
*/

console.log(1 / 0);
console.log(-1 / 0);

console.log(typeof Infinity);
console.log(typeof -Infinity);

/*
Output:
Infinity
-Infinity
number
number
*/

/*
==================================================
7. NaN (NOT-A-NUMBER)
==================================================
*/

{console.log("abc" * 2);
console.log(Math.sqrt(-1));

console.log(typeof NaN);
console.log(NaN === NaN);
console.log(NaN==NaN)}

/*
Output:
NaN
NaN
number
false
*/

/*
==================================================
8. CHECKING NaN
==================================================
*/

{console.log(Number.isNaN(NaN));
console.log(Number.isNaN("hello"));
console.log(Number.isNaN(100));}

/*
Output:
true
false
false

Important:
Number.isNaN() does not convert
the input into a number before checking.
*/

/*
==================================================
9. IMPORTANT NUMBER METHODS
==================================================
*/

// Check integer
console.log(Number.isInteger(10));
console.log(Number.isInteger(10.5));

// Check finite number
console.log(Number.isFinite(100));
console.log(Number.isFinite(Infinity));

// Check safe integer
console.log(Number.isSafeInteger(100));
console.log(Number.isSafeInteger(9007199254740992));

/*
Output:
true
false
true
false
true
false
*/

/*
==================================================
10. IMPORTANT NUMBER PROPERTIES
==================================================
*/

console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);

console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);

console.log(Number.POSITIVE_INFINITY);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.NaN);

/*
Output:
Largest representable finite number
Smallest positive representable number
9007199254740991
-9007199254740991
Infinity
-Infinity
NaN
*/

/*
==================================================
11. BIGINT
==================================================
*/

// BigInt supports integers beyond the safe
// integer range.

let bigNumber = 9007199254740993n;

console.log(bigNumber);
console.log(typeof bigNumber);

// BigInt and Number cannot be mixed directly.
// console.log(bigNumber + 10); // TypeError

console.log(bigNumber + 10n);

/*
Output:
9007199254740993n
bigint
9007199254741003n
*/

/*
==================================================
12. NUMBER CONVERSION
==================================================
*/

console.log(Number("123"));
console.log(Number("10.5"));
console.log(Number("hello"));

console.log(parseInt("100.50"));
console.log(parseFloat("100.50"));

/*
Output:
123
10.5
NaN
100
100.5
*/

/*
==================================================
13. ROUNDING METHODS
==================================================
*/

console.log(Math.round(10.6));
console.log(Math.floor(10.9));
console.log(Math.ceil(10.1));
console.log(Math.trunc(10.9));

/*
Output:
11
10
11
10
*/

/*
==================================================
Number System In Number 
==================================================
*/

// A. Decimal (Base 10)
// Digits: 0–9.

{
  let a = 100;
  let b = 25.5;

  console.log(a); // 100
  console.log(b); // 25.5
}

// B. Binary (Base 2)
// Digits: 0 and 1.
{let a = 0b1010;
let b = 0B1111;

console.log(a); // 10
console.log(b); // 15
}

// C. Octal (Base 8)
// Digits: 0–7.
{let a = 0o12;
let b = 0o17;

console.log(a); // 10
console.log(b); // 15
}


// D. Hexadecimal (Base 16)
// Digits: 0–9 and A–F.
{let a = 0xA;
let b = 0xFF;
let c = 0x10;

console.log(a); // 10
console.log(b); // 255
console.log(c); // 16
}


/*
==================================================
Number System Conversion Methods
Use toString() to convert a number into another base representation.
==================================================
*/


{let num = 255;

console.log(num.toString(2));  // 11111111
console.log(num.toString(8));  // 377
console.log(num.toString(10)); // 255
console.log(num.toString(16)); // ff
}


/*
==================================================
Exponential 
==================================================
*/

{let a = 1e3;
let b = 2e4;
let c = 5e-2;
let d = 3.5e2;

console.log(a); // 1000
console.log(b); // 20000
console.log(c); // 0.05
console.log(d); // 350
}

/*
==================================================
Special Case
==================================================
*/


{console.log(10 / 0);       // Infinity
console.log(-10 / 0);      // -Infinity
console.log(0 / 0);        // NaN
console.log("hello" * 10); // NaN

console.log(typeof Infinity); // number
console.log(typeof NaN);      // number
console.log(typeof -0);       // number
console.log(typeof Number("")) //number
}

/*
==================================================
Number Conversion Methods
==================================================
*/

{console.log(Number("100"));  // 100
console.log(Number("10.5")); // 10.5
console.log(Number(true));   // 1
console.log(Number(false));  // 0
console.log(Number(null));   // 0
console.log(Number("abc"));  // NaN
console.log(Number(""));     // 0
}

/*
==================================================
parseInt()
Converts a string into an integer, parsing from the beginning.
==================================================
*/

{console.log(parseInt("100"));      // 100
console.log(parseInt("10.99"));    // 10
console.log(parseInt("25px"));     // 25
console.log(parseInt("hello25"));  // NaN
}


/*
==================================================
parseFloat()
Converts a string into a floating-point number.
==================================================
*/

{console.log(parseFloat("10.99"));  // 10.99
console.log(parseFloat("25.50px"));// 25.5
console.log(parseFloat("hello"));  // NaN
}


