/*
========================================================
          OPTIONAL CHAINING OPERATOR (?.)
                  IN JAVASCRIPT
========================================================


 ? 1. DEFINITION
--------------------------------------------------------

Optional Chaining (?.) is an operator introduced
in ES2020 (ES11).

It allows us to safely access object properties,
array elements and function methods without getting
a TypeError when a reference is null or undefined.

If the value before ?. is null or undefined,
JavaScript stops evaluating the chain and returns
undefined.

In simple words:

Check whether a value exists before accessing
its property or calling its method.


? 2. SYNTAX
--------------------------------------------------------

object?.property

object?.method()

array?.[index]

object?.property?.nestedProperty


? 3. PROPERTIES / FEATURES
--------------------------------------------------------

1. Represented by ?.

2. Introduced in ES2020 (ES11).

3. Prevents TypeError when accessing properties
   of null or undefined references.

4. Returns undefined when the value before ?.
   is null or undefined.

5. Supports nested object properties.

6. Supports array element access.

7. Supports optional function calls.

8. It does not check whether a value is falsy.

9. It does not modify the original object.

10. It only prevents errors for nullish references
    along the optional chain.


? 4. BASIC EXAMPLE
--------------------------------------------------------
*/

// ! Without Optional Chaining

/* {let student = null;

console.log(student.name);} */

// OUTPUT:
// TypeError

//!  With Optional Chaining

{
  let student2 = null;

  console.log(student2?.name);
}

// OUTPUT:
// undefined

/*
? 5. NESTED OBJECT ACCESS
--------------------------------------------------------
*/

{
  let user = {
    name: "Abhiraj",
    address: {
      city: "Indore",
      state: "Madhya Pradesh",
    },
  };

  console.log(user?.address?.city);
}

// OUTPUT: Indore

// When nested property is missing

let employee = {
  name: "Rahul",
};

console.log(employee?.address?.city);

// OUTPUT: undefined

{
  let employee = {
    name: "dipu",
    department: {
      dname: "IT",
      dlocation: "Indore",
    },
  };

  console.log(employee.name);
  console.log(employee.department?.dname);
  console.log(employee.department?.dlocation);
  console.log(employee.department?.category);
}

//TODO -- Multiple Optional Chaining

{
  let student = {
    name: "Abhiraj",

    address: {
      city: "Indore",
      location: undefined,
    },

    college: {
      name: "SVCE",
      details: {
        university: "RGPV",
        department: undefined,
      },
    },

    skills: undefined,
  };

  console.log(student?.address?.city);
  console.log(student?.address?.location?.state);
  console.log(student?.college?.details?.university);
  console.log(student?.college?.details?.department?.name);
  console.log(student?.skills?.[0]);
}

/*
? 6. OPTIONAL CHAINING WITH ARRAYS
--------------------------------------------------------

Syntax:

array?.[index]
*/

let numbers = [10, 20, 30];

console.log(numbers?.[1]);

// OUTPUT: 20

let data = null;

console.log(data?.[0]);

// OUTPUT: undefined

{
    
let student = {
    name: "Abhiraj",
    subjects: ["Java", "Python", "JavaScript"]
};

console.log(student?.subjects?.[0]);
console.log(student?.subjects?.[1]);
console.log(student?.subjects?.[2]);
console.log(student?.subjects?.[5]);

/* output
Java
Python
JavaScript
undefined
 */

}

/*
? 7. OPTIONAL CHAINING WITH FUNCTIONS
--------------------------------------------------------

Syntax:

object.method?.()

It calls the method only if it exists
and is not null or undefined.
*/

let person = {
  name: "Abhiraj",

  greet() {
    console.log("Hello Buddy!");
  },
};

person.greet?.();

// OUTPUT: Hello Buddy!

let user2 = {};

user2.greet?.();

// OUTPUT: No error, returns undefined

/*
8. OPTIONAL CHAINING WITH DYNAMIC PROPERTIES
--------------------------------------------------------
*/

let property = "name";

let student3 = {
  name: "Abhiraj",
};

console.log(student3?.[property]);

// OUTPUT: Abhiraj

/*
9. OPTIONAL CHAINING WITH NULLISH COALESCING
--------------------------------------------------------

Both operators can be combined.

?. safely accesses a property.

?? provides a default value when the result
is null or undefined.
*/

let student4 = null;

let city = student4?.address?.city ?? "Unknown";

console.log(city);

// OUTPUT: Unknown

{

let student = {
    name: "Abhiraj",

    address: {
        city: undefined,
        state: "Madhya Pradesh"
    },

    subjects: ["JavaScript", "Python"]
};

// Optional Chaining + Nullish Coalescing

let name = student?.name ?? "Guest";
let city = student?.address?.city ?? "Unknown";
let state = student?.address?.state ?? "Not Available";
let subject = student?.subjects?.[0] ?? "No Subject";
let marks = student?.marks?.[0] ?? 0;

console.log(name);
console.log(city);
console.log(state);
console.log(subject);
console.log(marks);

}

/*
10. OPTIONAL CHAINING VS NORMAL CHAINING
--------------------------------------------------------

NORMAL CHAINING:

let user = null;

console.log(user.address.city);

OUTPUT:
TypeError


OPTIONAL CHAINING:

let user2 = null;

console.log(user2?.address?.city);

OUTPUT:
undefined


11. OPTIONAL CHAINING VS NULLISH COALESCING
--------------------------------------------------------

OPTIONAL CHAINING (?.)
Safely accesses properties or calls methods.

NULLISH COALESCING (??)
Provides a default value for null or undefined.
*/

let user3 = null;

console.log(user3?.name);

// OUTPUT: undefined

console.log(user3?.name ?? "Guest");

// OUTPUT: Guest

/*
12. IMPORTANT RULES
--------------------------------------------------------

1. ?. checks only null and undefined.

2. It does not check false, 0 or empty string.

3. It cannot be used on the left side of assignment.

   Incorrect:
   user?.name = "Abhiraj";

4. Optional chaining cannot be used on an
   undeclared root variable.

   Incorrect:
   console.log(unknownUser?.name);

   This still causes ReferenceError.

5. Optional function call only checks whether
   the method is nullish, not whether it is callable.

6. Optional chaining does not work with new:

   new Constructor?.();

   This is invalid syntax.

7. Parentheses can terminate an optional chain.

   Example:
   (user?.address).city

   This can still cause TypeError if address
   is undefined.


13. REAL-WORLD USE CASES
--------------------------------------------------------

1. Accessing API response data.
2. Handling missing user profile information.
3. Accessing nested JSON objects.
4. Safely accessing optional configuration.
5. Calling optional callback functions.
6. Accessing optional array elements.


14. INTERVIEW POINTS
--------------------------------------------------------

Q1. What does ?. return when the value is null?

Answer: undefined.

Q2. Does optional chaining check 0?

Answer: No.

Q3. Does optional chaining check false?

Answer: No.

Q4. Can optional chaining be used with arrays?

Answer: Yes.

Q5. Can optional chaining be used with functions?

Answer: Yes.

Q6. Can we assign a value using optional chaining?

Answer: No.

Q7. Does optional chaining prevent ReferenceError
    for an undeclared variable?

Answer: No.


========================================================
                   END OF NOTES
========================================================
*/
