
/*
==================================================
              JAVASCRIPT BOOLEAN
==================================================

Definition:
Boolean is a primitive data type that
represents true or false.

JavaScript values are evaluated as either
Truthy or Falsy in Boolean contexts.

==================================================
1. BOOLEAN VALUES
==================================================
*/

let isLoggedIn = true;
let isAdmin = false;

console.log(isLoggedIn);
console.log(isAdmin);
console.log(typeof isLoggedIn);

/*
Output:
true
false
boolean
*/


/*
==================================================
2. THE 8 FALSY VALUES
false, 0, -0, 0n, "", null, undefined, NaN
==================================================
*/

console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(-0));
console.log(Boolean(0n));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));

/*
Output:
false
false
false
false
false
false
false
false
*/


/*
==================================================
3. TRUTHY VALUES
1, -1, "hello", " ", [], {}, true
==================================================
*/

console.log(Boolean("Hello"));
console.log(Boolean("0"));
console.log(Boolean("false"));
console.log(Boolean(100));
console.log(Boolean(-10));
console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean(new Boolean(false)));

/*
Output:
true
true
true
true
true
true
true
true
*/


/*
==================================================
4. CONDITIONAL STATEMENTS
==================================================
*/

let age = 21;

if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}

/*
Output:
Eligible to vote
*/


/*
==================================================
5. BOOLEAN CONVERSION
==================================================
*/

console.log(Boolean(1));
console.log(Boolean(0));
console.log(Boolean("Abhiraj"));
console.log(Boolean(""));
console.log(Boolean([]));
console.log(Boolean(null));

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
6. LOGICAL AND (&&)
==================================================
*/

console.log(true && true);
console.log(true && false);
console.log(false && true);

/*
Output:
true
false
false
*/


/*
==================================================
7. LOGICAL OR (||)
==================================================
*/

console.log(true || false);
console.log(false || false);
console.log(false || true);

/*
Output:
true
false
true
*/


/*
==================================================
8. LOGICAL NOT (!)
==================================================
*/

console.log(!true);
console.log(!false);
console.log(!0);
console.log(!"Hello");

/*
Output:
false
true
true
false
*/


/*
==================================================
9. SHORT-CIRCUIT AND (&&)
==================================================
*/

console.log("Hello" && 100);
console.log(0 && 100);
console.log(true && "JavaScript");

/*
Output:
100
0
JavaScript
*/


/*
==================================================
10. SHORT-CIRCUIT OR (||)
==================================================
*/

console.log("" || "Guest");
console.log("Abhiraj" || "Guest");
console.log(0 || 100);

/*
Output:
Guest
Abhiraj
100
*/


/*
==================================================
11. DOUBLE NOT (!!)
==================================================
*/

// Converts any value into an actual Boolean.

console.log(!!"Hello");
console.log(!!0);
console.log(!![]);
console.log(!!null);

/*
Output:
true
false
true
false
*/


/*
==================================================
12. BOOLEAN OBJECT VS PRIMITIVE
==================================================
*/

let primitive = false;
let object = new Boolean(false);

console.log(typeof primitive);
console.log(typeof object);

if (object) {
    console.log("Object is truthy");
}

/*
Output:
boolean
object
Object is truthy

Reason:
All objects are truthy, even Boolean objects
containing false.
*/


/*
==================================================
END OF BOOLEAN DATA TYPE
==================================================
*/
