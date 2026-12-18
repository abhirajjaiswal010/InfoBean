
/*
=================================================
14. SCOPE AND CLOSURE
=================================================

PART 1: SCOPE
=================================================

1. GLOBAL SCOPE
2. FUNCTION SCOPE
3. BLOCK SCOPE
4. LEXICAL SCOPE

=================================================
1. GLOBAL SCOPE
=================================================
*/

let globalName = "Abhiraj";

function display() {
    console.log(globalName);
}

display();

// Output:
// Abhiraj


/*
=================================================
2. FUNCTION SCOPE
=================================================
*/

function student() {

    let name = "Abhiraj";
    var age = 21;

    console.log(name);
    console.log(age);
}

student();

// console.log(name); // ReferenceError
// console.log(age);  // ReferenceError

// let and var declared inside a function
// cannot be accessed outside that function.


/*
=================================================
3. BLOCK SCOPE
=================================================
*/

{
    let city = "Indore";
    const country = "India";

    console.log(city);
    console.log(country);
}

// console.log(city);    // ReferenceError
// console.log(country); // ReferenceError


/*
var DOES NOT FOLLOW BLOCK SCOPE
*/

{
    var score = 100;
}

console.log(score);

// Output:
// 100


/*
=================================================
4. LEXICAL SCOPE
=================================================
*/

function outer() {

    let message = "Hello";

    function inner() {

        function innerMost() {
            console.log(message);
        }

        innerMost();
    }

    inner();
}

outer();

// Output:
// Hello

// Inner functions can access variables
// from their outer lexical environments.


/*
=================================================
PART 2: SCOPE CHAIN
=================================================
*/

let a = 10;

function first() {

    let b = 20;

    function second() {

        let c = 30;

        console.log(a);
        console.log(b);
        console.log(c);
    }

    second();
}

first();

// Output:
// 10
// 20
// 30

// JavaScript searches for variables in the
// current scope, then outer scopes, then global scope.


/*
=================================================
PART 3: CLOSURE
=================================================
*/

/*
Definition:

A closure is created when a function remembers
variables from its outer lexical scope, even after
the outer function has finished executing.
*/


/*
=================================================
5. BASIC CLOSURE
=================================================
*/

function outerFunction() {

    let message = "Hello Abhiraj";

    function innerFunction() {
        console.log(message);
    }

    return innerFunction;
}

let myFunction = outerFunction();

myFunction();

// Output:
// Hello Abhiraj

// outerFunction() has finished executing,
// but innerFunction still remembers message.


/*
=================================================
6. CLOSURE WITH PARAMETERS
=================================================
*/

function greeting(name) {

    return function () {
        console.log("Hello", name);
    };
}

let greetAbhiraj = greeting("Abhiraj");
let greetRahul = greeting("Rahul");

greetAbhiraj();
greetRahul();

// Output:
// Hello Abhiraj
// Hello Rahul


/*
=================================================
7. DATA PRIVACY USING CLOSURE
=================================================
*/

function bankAccount() {

    let balance = 1000;

    return function () {

        console.log("Balance:", balance);
    };
}

let account = bankAccount();

account();

// Output:
// Balance: 1000

// balance cannot be directly accessed outside
// the bankAccount function.


/*
=================================================
8. CLOSURE WITH COUNTER
=================================================
*/

function counter() {

    let count = 0;

    return function () {

        count++;

        console.log("Count:", count);
    };
}

let increment = counter();

increment();
increment();
increment();

// Output:
// Count: 1
// Count: 2
// Count: 3


/*
=================================================
9. MULTIPLE CLOSURE INSTANCES
=================================================
*/

function createCounter() {

    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

let counter1 = createCounter();
let counter2 = createCounter();

counter1();
counter1();

counter2();
counter2();
counter2();

// Output:
// 1
// 2
// 1
// 2
// 3

// Each function call to createCounter()
// creates a separate lexical environment.


/*
=================================================
10. CLOSURE WITH SETTER AND GETTER
=================================================
*/

function createUser() {

    let username = "Abhiraj";

    return {

        getName: function () {
            return username;
        },

        setName: function (newName) {
            username = newName;
        }
    };
}

let user = createUser();

console.log(user.getName());

user.setName("Rahul");

console.log(user.getName());

// Output:
// Abhiraj
// Rahul


/*
=================================================
PART 4: IMPORTANT DIFFERENCES
=================================================

SCOPE:
Determines where variables can be accessed.

CLOSURE:
Allows a function to retain access to variables
from its outer lexical environment.

=================================================
INTERVIEW QUESTIONS
=================================================

Q1. What is Scope?

Ans: Scope determines the accessibility of variables.

Q2. What are the types of Scope?

Ans:
1. Global Scope
2. Function Scope
3. Block Scope
4. Lexical Scope

Q3. What is Lexical Scope?

Ans: Inner functions can access variables from
their outer functions based on where they are defined.

Q4. What is a Closure?

Ans: A function bundled with its remembered
lexical environment.

Q5. Why are Closures useful?

Ans:
1. Data Privacy
2. Data Encapsulation
3. Maintaining State
4. Function Factories

Q6. Does Closure work after the outer function ends?

Ans: Yes, as long as the inner function retains
a reference to that lexical environment.

Q7. Are all Nested Functions Closures?

Ans: Not necessarily. A closure is about retaining
access to an outer lexical environment.

=================================================
END OF TOPIC
=================================================
*/
