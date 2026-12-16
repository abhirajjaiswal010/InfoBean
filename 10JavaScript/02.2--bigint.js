
/*
==================================================
                JAVASCRIPT BIGINT
==================================================

Definition:
BigInt is a primitive data type introduced
in ES2020 to represent arbitrarily large integers.

It is useful beyond Number.MAX_SAFE_INTEGER.

==================================================
1. CREATING BIGINT
==================================================
*/

let a = 1234567890123456789012345n;
let b = BigInt("12345678901234567890");

console.log(a);
console.log(b);
console.log(typeof a);

/*
Output:
1234567890123456789012345n
12345678901234567890n
bigint
*/


/*
==================================================
2. BIGINT ARITHMETIC
==================================================
*/

let x = 100n;
let y = 20n;

console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);
console.log(x ** 2n);

/*
Output:
120n
80n
2000n
5n
0n
10000n
*/


/*
==================================================
3. BIGINT AND NUMBER MIXING
==================================================
*/

let num = 10n;
let value = 5;

// console.log(num + value); // TypeError

console.log(num + BigInt(value));

/*
Output:
15n

Reason:
BigInt and Number cannot be mixed
directly in arithmetic.
*/


/*
==================================================
4. MATH METHODS WITH BIGINT
==================================================
*/

// console.log(Math.sqrt(16n)); // TypeError

console.log(Math.sqrt(Number(16n)));

/*
Output:
4

Reason:
Math methods work with Number,
not BigInt directly.
*/


/*
==================================================
5. BIGINT DIVISION
==================================================
*/

console.log(10n / 3n);
console.log(-10n / 3n);

/*
Output:
3n
-3n

Reason:
BigInt division truncates the decimal
portion towards zero.
*/


/*
==================================================
6. BIGINT COMPARISON
==================================================
*/

console.log(10n > 5n);
console.log(10n === 10);
console.log(10n == 10);
console.log(10n < 20);

/*
Output:
true
false
true
true
*/


/*
==================================================
7. UNARY PLUS RESTRICTION
==================================================
*/

let number = 10n;

// console.log(+number); // TypeError

console.log(-number);

/*
Output:
-10n

Reason:
Unary plus is not supported with BigInt.
Unary minus is supported.
*/


/*
==================================================
8. BIGINT CONVERSION
==================================================
*/

console.log(BigInt(100));
console.log(BigInt("5000"));

// console.log(BigInt(10.5)); // RangeError

/*
Output:
100n
5000n

Reason:
BigInt cannot represent decimal values.
*/


/*
==================================================
9. BIGINT IMPORTANT PROPERTIES
==================================================
*/

console.log(Number.MAX_SAFE_INTEGER);
console.log(typeof 100n);

/*
Output:
9007199254740991
bigint
*/


/*
==================================================
END OF BIGINT
==================================================
*/
