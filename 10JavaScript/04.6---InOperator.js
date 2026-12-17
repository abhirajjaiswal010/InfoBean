
/*
====================================================
            JAVASCRIPT IN OPERATOR
====================================================

1. DEFINITION
--------------
The 'in' operator checks whether a specified
property exists inside an object.

It returns:
    true  -> Property exists
    false -> Property does not exist

IMPORTANT:
It checks property names, not property values.


2. SYNTAX
----------
"property" in object


3. BASIC EXAMPLE
----------------
*/

let student = {
    name: "Abhiraj",
    age: 21,
    course: "B.Tech"
};

console.log("name" in student);      // true
console.log("age" in student);       // true
console.log("city" in student);      // false


/*
4. PROPERTY EXISTS BUT VALUE IS UNDEFINED
------------------------------------------
The 'in' operator checks whether the property
exists, not whether it has a value.
*/

let user = {
    name: "Raj",
    email: undefined
};

console.log("email" in user);        // true
console.log("phone" in user);        // false

console.log(user.email);             // undefined


/*
5. IN OPERATOR WITH ARRAYS
---------------------------
For arrays, 'in' checks whether an index exists.
*/

let numbers = [10, 20, 30, 40];

console.log(0 in numbers);           // true
console.log(2 in numbers);           // true
console.log(5 in numbers);           // false

// It checks indexes, NOT values.
console.log(20 in numbers);          // false


/*
6. IN OPERATOR WITH ARRAYS (HOLES)
-----------------------------------
An array can contain empty slots.
*/

let arr = [10, , 30];

console.log(0 in arr);               // true
console.log(1 in arr);               // false
console.log(2 in arr);               // true


/*
7. IN OPERATOR WITH INHERITED PROPERTIES
-----------------------------------------
The 'in' operator also checks the prototype chain.
*/

let person = {
    name: "Abhiraj"
};

console.log("name" in person);       // true
console.log("toString" in person);   // true
console.log("constructor" in person); // true


/*
8. IN OPERATOR VS HASOWNPROPERTY()
-----------------------------------
'in' checks own + inherited properties.

hasOwnProperty() checks only own properties.
*/

let parent = {
    city: "Indore"
};

let child = Object.create(parent);
child.name = "Raj";

console.log("name" in child);        // true
console.log("city" in child);        // true

console.log(child.hasOwnProperty("name")); // true
console.log(child.hasOwnProperty("city")); // false


/*
9. IN OPERATOR WITH CONDITIONAL STATEMENTS
-------------------------------------------
Useful for checking whether an object contains
a particular property before accessing it.
*/

let employee = {
    name: "Rahul",
    salary: 50000
};

if ("salary" in employee) {
    console.log("Salary:", employee.salary);
} else {
    console.log("Salary not available");
}


/*
10. DYNAMIC PROPERTY CHECKING
------------------------------
The property name can be stored in a variable.
*/

let product = {
    id: 101,
    price: 2000
};

let key = "price";

console.log(key in product);         // true

key = "discount";

console.log(key in product);         // false


/*
11. IN OPERATOR WITH CLASSES
-----------------------------
Class methods are generally stored on the prototype.
Therefore, 'in' can detect inherited class methods.
*/

class Animal {
    eat() {
        console.log("Eating...");
    }
}

let dog = new Animal();

console.log("eat" in dog);           // true
console.log("name" in dog);          // false


/*
12. IMPORTANT RULES
--------------------

1. The right side must be an object.
2. The left side must be a property key.
3. Property keys are strings or symbols.
4. It checks own and inherited properties.
5. It checks array indexes, not array values.
6. A property with undefined value still exists.
7. It returns a boolean.
8. Using 'in' with null or undefined throws an error.
*/

// console.log("name" in null);      // TypeError
// console.log("name" in undefined); // TypeError


/*
13. IN VS OBJECT.HASOWN()
--------------------------

'in':
    Checks own + inherited properties.

Object.hasOwn():
    Checks only own properties.

*/

let details = {
    name: "Abhiraj"
};

console.log("name" in details); 
// true

console.log(Object.hasOwn(details, "name"));
// true

console.log("toString" in details);
// true

console.log(Object.hasOwn(details, "toString"));
// false


/*
14. INTERVIEW QUESTIONS
------------------------

Q1. What does the 'in' operator return?
    Answer: Boolean (true or false).

Q2. Does 'in' check property values?
    Answer: No, it checks property existence.

Q3. Does 'in' check inherited properties?
    Answer: Yes.

Q4. What does 20 in [10, 20, 30] return?
    Answer: false, because 20 is a value, not an index.

Q5. What does 1 in [10, , 30] return?
    Answer: false, because index 1 is an empty slot.

Q6. What is the difference between 'in' and
    hasOwnProperty()?
    Answer: 'in' checks own + inherited properties,
    whereas hasOwnProperty() checks only own properties.

====================================================
                    END
====================================================
*/
