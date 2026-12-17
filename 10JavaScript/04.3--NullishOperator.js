
/*
========================================================
       NULLISH COALESCING OPERATOR (??) IN JAVASCRIPT
========================================================


 ? 1. DEFINITION
--------------------------------------------------------

The Nullish Coalescing Operator (??) is a logical
operator introduced in ES2020.

It returns the RIGHT-HAND value only when the
LEFT-HAND value is null or undefined.

Otherwise, it returns the LEFT-HAND value.

In simple words:
If a value is null or undefined, provide a default value.


2. SYNTAX
--------------------------------------------------------

let result = value ?? defaultValue;

Example:

let username = null;

let result = username ?? "Guest";

console.log(result);

OUTPUT:
Guest


3. PROPERTIES / FEATURES
--------------------------------------------------------

1. It is represented by ??.

2. It was introduced in ES2020 (ES11).

3. It checks only two values:
   - null
   - undefined

4. It does not consider 0 as nullish.

5. It does not consider false as nullish.

6. It does not consider an empty string as nullish.

7. It supports short-circuit evaluation.

8. It evaluates the right-hand expression only
   when the left-hand value is nullish.

9. It can be used with variables, expressions
   and function return values.

10. It is useful for assigning default values.


4. BASIC EXAMPLES
--------------------------------------------------------
*/

// Example 1: null

let a = null;

console.log(a ?? 100);

// OUTPUT: 100


// Example 2: undefined

let b = undefined;

console.log(b ?? 200);

// OUTPUT: 200


// Example 3: Normal value

let c = 50;

console.log(c ?? 300);

// OUTPUT: 50


// Example 4: Zero

let d = 0;

console.log(d ?? 100);

// OUTPUT: 0


// Example 5: False

let e = false;

console.log(e ?? true);

// OUTPUT: false


// Example 6: Empty String

let f = "";

console.log(f ?? "Hello");

// OUTPUT: ""


/*
5. NULLISH (??) VS OR (||) OPERATOR
--------------------------------------------------------

Nullish Coalescing (??):
Returns the default value only for null and undefined.

Logical OR (||):
Returns the default value for any falsy value.

Falsy values in JavaScript:
false, 0, -0, 0n, "", null, undefined, NaN
*/

let value = 0;

console.log(value ?? 10);

// OUTPUT: 0

console.log(value || 10);

// OUTPUT: 10


/*
COMPARISON TABLE
--------------------------------------------------------

VALUE          ??              ||
--------------------------------------------------------
null           Default         Default
undefined      Default         Default
0              0               Default
false          false           Default
""             ""              Default
NaN            NaN             Default
"Hello"        Hello           Hello


6. NULLISH ASSIGNMENT OPERATOR (??=)
--------------------------------------------------------

The ??= operator assigns a default value only when
the existing variable is null or undefined.

SYNTAX:

variable ??= value;

Example 1:
*/

let username = null;

username ??= "Guest";

console.log(username);

// OUTPUT: Guest


// Example 2:

let age = 0;

age ??= 18;

console.log(age);

// OUTPUT: 0


/*
7. SHORT-CIRCUIT EVALUATION
--------------------------------------------------------

If the left-hand value is not nullish,
the right-hand expression is not executed.
*/

let name = "Abhiraj";

let result = name ?? console.log("Executed");

console.log(result);

/*
OUTPUT:
Abhiraj

Explanation:
The right-hand expression is skipped because
name is neither null nor undefined.
*/


/*
8. CHAINING NULLISH OPERATORS
--------------------------------------------------------

Multiple nullish operators can be chained.

JavaScript checks values from left to right
and returns the first non-nullish value.
*/

let first = null;
let second = undefined;
let third = "JavaScript";

let output = first ?? second ?? third ?? "Default";

console.log(output);

// OUTPUT: JavaScript


/*
9. NULLISH OPERATOR WITH FUNCTION
--------------------------------------------------------
*/

function getUsername() {
    return null;
}

let user = getUsername() ?? "Guest";

console.log(user);

// OUTPUT: Guest


/*
10. NULLISH OPERATOR WITH OBJECT PROPERTIES
--------------------------------------------------------
*/

let student = {
    name: "Abhiraj",
    age: null
};

let studentAge = student.age ?? 18;

console.log(studentAge);

// OUTPUT: 18


/*
11. NULLISH OPERATOR WITH ARRAYS
--------------------------------------------------------
*/

let numbers = [10, null, 30];

let secondValue = numbers[1] ?? 0;

console.log(secondValue);

// OUTPUT: 0


/*
12. IMPORTANT RULE: MIXING WITH && AND ||
--------------------------------------------------------

JavaScript does not allow directly mixing ??
with && or || without parentheses.

Incorrect:

let ans = null ?? false || true;

This produces SyntaxError.

Correct:
*/

let ans1 = (null ?? false) || true;

console.log(ans1);

// OUTPUT: true


/*
13. ADVANCED INTERVIEW POINTS
--------------------------------------------------------

1. ?? uses nullish checking, not truthy checking.

2. The comparison is based on null and undefined.

3. NaN is not nullish.

4. Empty arrays and empty objects are not nullish.

5. Nullish chaining returns the first non-nullish value.

6. ??= does not overwrite valid values such as 0,
   false and empty strings.

7. ?? has lower precedence than arithmetic operators.

8. ?? cannot be directly mixed with && and ||
   without explicit grouping parentheses.


14. REAL-WORLD USE CASES
--------------------------------------------------------

1. Providing default username.
2. Handling missing API response properties.
3. Setting default configuration values.
4. Handling optional object properties.
5. Providing default pagination values.
6. Handling missing user preferences.


========================================================
                  END OF NOTES
========================================================
*/
