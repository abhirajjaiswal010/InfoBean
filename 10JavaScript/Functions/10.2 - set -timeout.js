/*
====================================================
            SETTIMEOUT() IN JAVASCRIPT
====================================================

CONCEPT:
---------
setTimeout() executes a callback function after
a specified time delay.

SYNTAX:
---------
setTimeout(callback, delay, arg1, arg2, ...);

PARAMETERS:
1. callback -> Function to execute.
2. delay    -> Delay in milliseconds.
3. arg1...  -> Optional arguments passed to callback.

IMPORTANT:
1000 milliseconds = 1 second.

The delay specifies a minimum waiting time,
not an exact execution time.
*/

// ==================================================
// 1. BASIC SETTIMEOUT()
// ==================================================

setTimeout(function () {
  console.log("Hello JavaScript!");
}, 2000);

{
  console.time("Execution Time");

  setTimeout(function () {
    console.log("Hello JavaScript!");

    console.timeEnd("Execution Time");
  }, 5000);
}

// Output after approximately 2 seconds:
// Hello JavaScript!

// ==================================================
// 2. SETTIMEOUT WITH ARROW FUNCTION
// ==================================================
console.time("TIME");

setTimeout(() => {
  console.log("Welcome Abhiraj!");
  console.timeEnd("TIME");
}, 1000);

// Output after approximately 1 second:
// Welcome Abhiraj!

// ==================================================
// 3. SETTIMEOUT WITH NAMED FUNCTION
// ==================================================


function greet() {
  console.log("Good Morning!");
}


setTimeout(greet, 2000);

// Output after approximately 2 seconds:
// Good Morning!

// ==================================================
// 4. PASSING ARGUMENTS TO CALLBACK
// ==================================================

function display(name, age) {
  console.log(name);
  console.log(age);
}

setTimeout(display, 1000, "Abhiraj", 21);

// Output after approximately 1 second:
// Abhiraj
// 21

// ==================================================
// 5. ASYNCHRONOUS BEHAVIOUR
// ==================================================

console.log("Start");

setTimeout(() => {
  console.log("Middle");
}, 2000);

console.log("End");

// Output:
// Start
// End
// Middle (after approximately 2 seconds)

// ==================================================
// 6. STORING TIMER ID
// ==================================================

const timerId = setTimeout(() => {
  console.log("Timer executed");
}, 3000);

console.log(timerId);

// Output:
// A timer ID (number in browsers, object in Node.js)

// ==================================================
// 7. CLEARTIMEOUT()
// ==================================================

/*
CONCEPT:
clearTimeout() cancels a scheduled timeout
before its callback executes.
*/

const timer = setTimeout(() => {
  console.log("This will not execute");
}, 3000);

clearTimeout(timer);

// Output:
// No output from the cancelled callback.

// ==================================================
// 8. PRACTICAL EXAMPLE: LOGIN MESSAGE
// ==================================================

function login() {
  console.log("Login successful");

  setTimeout(() => {
    console.log("Redirecting to dashboard...");
  }, 2000);
}

login();

// Output:
// Login successful
// Redirecting to dashboard... (after 2 seconds)

// ==================================================
// 9. SETTIMEOUT WITH ZERO DELAY
// ==================================================

console.log("First");

setTimeout(() => {
  console.log("Second");
}, 0);

console.log("Third");

// Output:
// First
// Third
// Second

// ==================================================
// 10. SETTIMEOUT INSIDE A LOOP
// ==================================================

for (let i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, i * 1000);
}

// Output:
// 1 (after approximately 1 second)
// 2 (after approximately 2 seconds)
// 3 (after approximately 3 seconds)

// ==================================================
// QUICK REVISION
// ==================================================

/*
1. setTimeout()
   -> Executes callback after a delay.

2. clearTimeout()
   -> Cancels a scheduled timeout.

3. Timer ID
   -> Identifies the scheduled timer.

4. Delay
   -> Specified in milliseconds.

5. Callback
   -> Function executed after the delay.

6. Asynchronous
   -> Does not block the remaining synchronous code.

7. Zero delay
   -> Callback is scheduled, not executed immediately.

8. Return value
   -> Timer ID.

INTERVIEW NOTE:
setTimeout() does not guarantee execution at
the exact specified time. The callback executes
when its timer expires and the event loop can
schedule it for execution.
*/
