/*
====================================================
          JAVASCRIPT FUNCTION INTRODUCTION
====================================================

1. DEFINITION
--------------

A function is a reusable block of code designed
to perform a particular task.

We write code inside a function and execute it
whenever we call that function.

WHY FUNCTIONS?
--------------
1. Code reusability
2. Avoid code repetition
3. Better readability
4. Easy debugging
5. Code organization


2. BASIC SYNTAX
----------------

function functionName() {
    // Code to execute
}

functionName(); // Function call


3. FIRST FUNCTION
-----------------
*/

function greet() {
  console.log("Hello Abhiraj!");
}

// Function call
greet();

// Output:
// Hello Abhiraj!

/*
4. FUNCTION WITHOUT CALLING
----------------------------
Defining a function does not execute its code.

The function executes only when it is called.
*/

function welcome() {
  console.log("Welcome to JavaScript");
}

// No output because function is not called.

/*
5. FUNCTION CALL MULTIPLE TIMES
--------------------------------
A function can be called multiple times.
*/

function sayHello() {
  console.log("Hello Buddy!");
}

sayHello();
sayHello();
sayHello();

// Output:
// Hello Buddy!
// Hello Buddy!
// Hello Buddy!

/*
6. FUNCTION WITH PARAMETERS
-----------------------------
Parameters are variables declared inside
the function definition.
*/

function greetUser(name) {
  console.log("Hello " + name);
}

greetUser("Abhiraj");
greetUser("Rahul");

// Output:
// Hello Abhiraj
// Hello Rahul

/*
7. FUNCTION WITH RETURN
-------------------------
The return statement sends a value back
to the place where the function was called.
*/

function add() {
  return 10 + 20;
}

let result = add();

console.log(result);

// Output:
// 30

// ##### Function with Object
{
  function getStudent() {
    return {
      name: "Abhiraj",
      age: 21,
      course: "B.Tech CSE",
      isPlaced: false,
    };
  }

  let student = getStudent();

  console.table(student);
  console.log(student.name);
  console.log(student.age);
  console.log(student.course);

  /* Output    
  {
  name: "Abhiraj",
  age: 21,
  course: "B.Tech CSE",
  isPlaced: false
}

Abhiraj
21
B.Tech CSE */
}

/*
8. FUNCTION WITH PARAMETERS AND RETURN
----------------------------------------
*/

function multiply(a, b) {
  return a * b;
}

let answer = multiply(5, 4);

console.log(answer);

// Output:
// 20

/*
9. FUNCTION WITHOUT RETURN
----------------------------
If a function does not explicitly return
a value, JavaScript returns undefined.
*/

function showMessage() {
  console.log("Learning Functions");
}

let output = showMessage();

console.log(output);

// Output:
// Learning Functions
// undefined

/*
10. FUNCTION WITH CONDITIONAL LOGIC
-------------------------------------
A function can contain conditions and
perform different tasks.
*/

function checkAge(age) {
  if (age >= 18) {
    console.log("Eligible to vote");
  } else {
    console.log("Not eligible to vote");
  }
}

checkAge(21);
checkAge(15);

// Output:
// Eligible to vote
// Not eligible to vote

/*
?  11. FUNCTION EXECUTION FLOW
-----------------------------

Step 1: Function is defined.
Step 2: Function is called.
Step 3: Execution enters the function.
Step 4: Function executes its statements.
Step 5: Function returns a value or undefined.
Step 6: Execution continues after the function call.


12. IMPORTANT PROPERTIES
-------------------------

1. A function is a reusable block of code.
2. Function definition alone does not execute it.
3. A function executes when it is called.
4. A function can accept parameters.
5. A function can return a value.
6. A function can be called multiple times.
7. A function without an explicit return
   returns undefined.
8. JavaScript functions are first-class objects.


13. INTERVIEW QUESTIONS
------------------------

Q1. What is a function?
    A reusable block of code that performs a task.

Q2. What happens when we define a function?
    JavaScript creates the function, but its body
    does not execute immediately.

Q3. What happens if we don't call a function?
    Its body will not execute.

Q4. What does a function return by default?
    undefined, if no explicit return is executed.

Q5. Can a function be called multiple times?
    Yes.

Q6. What is the difference between console.log()
    and return?

    console.log() -> Displays a value in the console.
    return       -> Sends a value back to the caller.

====================================================
                    END
====================================================
*/


// Type of Function