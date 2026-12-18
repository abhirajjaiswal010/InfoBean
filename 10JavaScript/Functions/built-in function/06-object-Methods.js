
// ====================================================
// 06. JAVASCRIPT OBJECT METHODS
// ====================================================

/*
CONCEPT:
An object stores data in key-value pairs.

Example:
{
    name: "Abhiraj",
    age: 21
}

Object methods help us:
1. Access object properties.
2. Convert objects into arrays.
3. Copy and combine objects.
4. Check object properties.
5. Control object modification.
*/


// ====================================================
// 1. Object.keys()
// ====================================================

/*
CONCEPT:
Returns an array containing an object's
own enumerable string-keyed property names.
*/

let user = {
    name: "Abhiraj",
    age: 21,
    role: "Developer"
};

console.log(Object.keys(user));
// ["name", "age", "role"]


// ====================================================
// 2. Object.values()
// ====================================================

/*
CONCEPT:
Returns an array containing an object's
own enumerable property values.
*/

console.log(Object.values(user));
// ["Abhiraj", 21, "Developer"]


// ====================================================
// 3. Object.entries()
// ====================================================

/*
CONCEPT:
Returns an array of key-value pairs.
Each pair is represented as a two-element array.
*/

console.log(Object.entries(user));

// [
//   ["name", "Abhiraj"],
//   ["age", 21],
//   ["role", "Developer"]
// ]


// ====================================================
// 4. Object.fromEntries()
// ====================================================

/*
CONCEPT:
Converts an array of key-value pairs
into an object.
*/

let entries = [
    ["name", "Abhiraj"],
    ["age", 21],
    ["city", "Indore"]
];

let newUser = Object.fromEntries(entries);

console.log(newUser);
// { name: "Abhiraj", age: 21, city: "Indore" }


// ====================================================
// 5. Object.assign()
// ====================================================

/*
CONCEPT:
Copies enumerable own properties from source
objects into a target object.

IMPORTANT:
It performs a shallow copy.
*/

let original = {
    name: "Abhiraj",
    age: 21
};

let copied = Object.assign({}, original);

console.log(copied);
// { name: "Abhiraj", age: 21 }


// ====================================================
// 6. Object.hasOwn()
// ====================================================

/*
CONCEPT:
Checks whether an object directly owns
a particular property.

Returns true or false.
*/

let employee = {
    name: "Rahul",
    salary: 50000
};

console.log(Object.hasOwn(employee, "name")); // true
console.log(Object.hasOwn(employee, "city")); // false


// ====================================================
// 7. Object.freeze()
// ====================================================

/*
CONCEPT:
Prevents adding, removing or changing
existing own properties.

IMPORTANT:
Freeze is shallow.
Nested objects are not automatically frozen.
*/

let settings = {
    theme: "dark",
    language: "English"
};

Object.freeze(settings);

settings.theme = "light";
settings.mode = "admin";

console.log(settings);
// { theme: "dark", language: "English" }


// ====================================================
// 8. Object.seal()
// ====================================================

/*
CONCEPT:
Prevents adding or removing properties.

Existing writable properties can still be updated.
*/

let account = {
    username: "abhi",
    active: true
};

Object.seal(account);

account.active = false;  // Allowed
account.city = "Indore"; // Not allowed
delete account.username; // Not allowed

console.log(account);
// { username: "abhi", active: false }


// ====================================================
// 9. Object.is()
// ====================================================

/*
CONCEPT:
Compares two values using SameValue semantics.

Useful for precise equality checks.
*/

console.log(Object.is(10, 10));   // true
console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(0, -0));    // false

console.log(Object.is("A", "B")); // false


// ====================================================
// 10. Object.create()
// ====================================================

/*
CONCEPT:
Creates a new object with a specified prototype.
*/

let person = {
    greet() {
        return "Hello!";
    }
};

let student = Object.create(person);

student.name = "Abhiraj";

console.log(student.name);    // Abhiraj
console.log(student.greet()); // Hello!


// ====================================================
// 11. Object.defineProperty()
// ====================================================

/*
CONCEPT:
Defines or modifies a property with
specific property descriptors.

Common descriptors:
- value
- writable
- enumerable
- configurable
*/

let product = {};

Object.defineProperty(product, "price", {
    value: 999,
    writable: false,
    enumerable: true,
    configurable: false
});

console.log(product.price); // 999

product.price = 500;

console.log(product.price); // 999


// ====================================================
// 12. Object.getOwnPropertyDescriptor()
// ====================================================

/*
CONCEPT:
Returns the descriptor of an object's own property.
*/

console.log(
    Object.getOwnPropertyDescriptor(product, "price")
);

// {
//   value: 999,
//   writable: false,
//   enumerable: true,
//   configurable: false
// }


// ====================================================
// 13. Object.getPrototypeOf()
// ====================================================

/*
CONCEPT:
Returns the prototype of an object.
*/

let animal = {
    type: "Living"
};

let dog = Object.create(animal);

console.log(Object.getPrototypeOf(dog) === animal);
// true


// ====================================================
// 14. Object.setPrototypeOf()
// ====================================================

/*
CONCEPT:
Sets the prototype of an existing object.

NOTE:
Generally avoid using it frequently in performance-
sensitive code. Prefer Object.create() when possible.
*/

let vehicle = {
    wheels: 4
};

let car = {};

Object.setPrototypeOf(car, vehicle);

console.log(car.wheels); // 4


// ====================================================
// PRACTICAL PROJECT EXAMPLE
// ====================================================

// Transform API user data.

let apiUser = {
    id: 101,
    name: "Abhiraj",
    email: "abhi@example.com"
};

// Extract keys.
let userKeys = Object.keys(apiUser);

// Extract values.
let userValues = Object.values(apiUser);

// Create a copy.
let userCopy = { ...apiUser };

// Check required property.
let hasEmail = Object.hasOwn(apiUser, "email");

console.log(userKeys);
// ["id", "name", "email"]

console.log(userValues);
// [101, "Abhiraj", "abhi@example.com"]

console.log(userCopy);

console.log(hasEmail);
// true


// ====================================================
// IMPORTANT INTERVIEW DIFFERENCES
// ====================================================

/*
1. Object.keys()
   Returns property names.

2. Object.values()
   Returns property values.

3. Object.entries()
   Returns key-value pairs.

4. Object.fromEntries()
   Converts key-value pairs into an object.

5. Object.assign()
   Copies properties into a target object.
   Performs a shallow copy.

6. Object.freeze()
   Prevents adding, removing and updating
   existing own properties.

7. Object.seal()
   Prevents adding and removing properties,
   but allows updating writable properties.

8. Object.hasOwn()
   Checks only the object's own properties.

9. Object.is()
   Compares values using SameValue semantics.

10. Object.create()
    Creates an object with a specified prototype.

IMPORTANT:
Spread syntax ({ ...obj }) also creates a shallow copy,
but it is syntax, not an Object method.
*/

// ====================================================
// END OF OBJECT METHODS
// ====================================================
