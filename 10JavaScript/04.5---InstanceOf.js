
/*
========================================================
             INSTANCEOF OPERATOR IN JAVASCRIPT
========================================================


1. DEFINITION
--------------------------------------------------------

The instanceof operator is used to check whether 
an object belongs to a particular constructor's
prototype chain.

It returns a Boolean value:

true  -> If the object belongs to that prototype chain.
false -> If it does not belong to that prototype chain.

In simple words:

It checks whether an object is an instance of
a particular class or constructor.


2. SYNTAX
--------------------------------------------------------

object instanceof Constructor

Example:

let arr = [];

console.log(arr instanceof Array);

// OUTPUT: true


3. PROPERTIES / FEATURES
--------------------------------------------------------

1. It is a relational operator.

2. It returns either true or false.

3. It checks the prototype chain of an object.

4. It is commonly used with classes and constructors.

5. It can be used with built-in constructors.

6. It works with custom constructors.

7. Primitive values generally return false.

8. It does not check the actual object's properties.

9. It is case-sensitive.

10. It can be customized using Symbol.hasInstance.


4. BASIC EXAMPLES
--------------------------------------------------------
*/

// Example 1: Array

let numbers = [10, 20, 30];

console.log(numbers instanceof Array);

// OUTPUT: true


// Example 2: Object

let student = {
    name: "Abhiraj"
};

console.log(student instanceof Object);

// OUTPUT: true


// Example 3: String Object

let name = new String("Abhiraj");

console.log(name instanceof String);

// OUTPUT: true


// Example 4: Number Object

let number = new Number(100);

console.log(number instanceof Number);

// OUTPUT: true


// Example 5: Function

function greet() {
    console.log("Hello");
}

console.log(greet instanceof Function);

// OUTPUT: true


/*
5. PRIMITIVE VS OBJECT
--------------------------------------------------------

Primitive values are not instances of their
corresponding wrapper constructors.
*/

let a = "Hello";
let b = 100;
let c = true;

console.log(a instanceof String);  // false
console.log(b instanceof Number);  // false
console.log(c instanceof Boolean); // false


// Object wrappers:

let x = new String("Hello");
let y = new Number(100);
let z = new Boolean(true);

console.log(x instanceof String);  // true
console.log(y instanceof Number);  // true
console.log(z instanceof Boolean); // true


/*
6. CUSTOM CONSTRUCTOR
--------------------------------------------------------

instanceof also works with user-defined constructors.
*/

function Student(name) {
    this.name = name;
}

let s1 = new Student("Abhiraj");

console.log(s1 instanceof Student);

// OUTPUT: true

console.log(s1 instanceof Object);

// OUTPUT: true


/*
7. INSTANCEOF WITH CLASSES
--------------------------------------------------------
*/

class Employee {

    constructor(name) {
        this.name = name;
    }
}

let emp = new Employee("Rahul");

console.log(emp instanceof Employee);

// OUTPUT: true

console.log(emp instanceof Object);

// OUTPUT: true


/*
8. PROTOTYPE CHAIN
--------------------------------------------------------

instanceof checks whether the constructor's
prototype exists in the object's prototype chain.
*/

class Animal {}

class Dog extends Animal {}

let dog = new Dog();

console.log(dog instanceof Dog);    // true
console.log(dog instanceof Animal); // true
console.log(dog instanceof Object); // true


/*
9. INSTANCEOF WITH BUILT-IN OBJECTS
--------------------------------------------------------
*/

let arr = [];

let date = new Date();

let regex = /hello/;

console.log(arr instanceof Array);    // true
console.log(date instanceof Date);    // true
console.log(regex instanceof RegExp); // true

console.log(arr instanceof Object);   // true


/*
10. IMPORTANT DIFFERENCE:
    TYPEOF VS INSTANCEOF
--------------------------------------------------------

typeof:
Checks the type of a value.

instanceof:
Checks the prototype chain of an object.
*/

let value1 = "JavaScript";
let value2 = ["Java", "Python"];
let value3 = { name: "Abhiraj" };

console.log(typeof value1);              // string
console.log(typeof value2);              // object
console.log(typeof value3);              // object

console.log(value1 instanceof String);   // false
console.log(value2 instanceof Array);    // true
console.log(value3 instanceof Object);   // true


/*
11. NULL AND UNDEFINED
--------------------------------------------------------
*/

let n = null;
let u = undefined;

// console.log(n instanceof Object); 
// false

// console.log(u instanceof Object);
// false


/*
12. IMPORTANT LIMITATIONS
--------------------------------------------------------

1. instanceof is not suitable for checking primitive
   data types.

2. Objects created in different JavaScript realms
   (such as different iframes) may fail instanceof
   checks against another realm's constructor.

3. Changing a constructor's prototype can affect
   instanceof results.

4. Using a non-callable or invalid right-hand operand
   can throw TypeError.

5. instanceof checks prototype relationships,
   not object contents.


13. ADVANCED: SYMBOL.HASINSTANCE
--------------------------------------------------------

Symbol.hasInstance allows customising how
instanceof checks an object.
*/

class EvenNumber {

    static [Symbol.hasInstance](value) {
        return typeof value === "number" && value % 2 === 0;
    }
}

console.log(10 instanceof EvenNumber); // true
console.log(7 instanceof EvenNumber);  // false


/*
14. REAL-WORLD USE CASES
--------------------------------------------------------

1. Checking whether a value is an array.
2. Checking whether an object belongs to a class.
3. Validating custom class instances.
4. Identifying Date and RegExp objects.
5. Working with inheritance and prototype chains.


========================================================
                  END OF NOTES
========================================================
*/
