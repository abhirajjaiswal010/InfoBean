/*
====================================================
          ? SETINTERVAL() IN JAVASCRIPT
====================================================

CONCEPT:
---------
setInterval() repeatedly executes a callback
function after a specified time interval.

SYNTAX:
---------
setInterval(callback, delay, arg1, arg2, ...);

PARAMETERS:
1. callback -> Function to execute.
2. delay    -> Time interval in milliseconds.
3. arg1...  -> Optional arguments passed to callback.

IMPORTANT:
1000 milliseconds = 1 second.

It continues executing until clearInterval()
is called.
*/

// ==================================================
// 1. BASIC SETINTERVAL()
// ==================================================

setInterval(function () {
  console.log("Hello JavaScript!");
}, 2000);

// Output:
// Hello JavaScript! (every approximately 2 seconds)

// ==================================================
// 2. SETINTERVAL WITH ARROW FUNCTION
// ==================================================

setInterval(() => {
  console.log("Welcome Abhiraj!");
}, 1000);

// Output:
// Welcome Abhiraj! (every approximately 1 second)

// ==================================================
// 3. SETINTERVAL WITH NAMED FUNCTION
// ==================================================

function greet() {
  console.log("Good Morning!");
}

setInterval(greet, 2000);

// Output:
// Good Morning! (every approximately 2 seconds)

// ==================================================
// 4. PASSING ARGUMENTS TO CALLBACK
// ==================================================

function display(name, age) {
  console.log(name, age);
}

setInterval(display, 2000, "Abhiraj", 21);

// Output:
// Abhiraj 21 (every approximately 2 seconds)

// ==================================================
// 5. ASYNCHRONOUS BEHAVIOUR
// ==================================================

console.log("Start");

setInterval(() => {
  console.log("Interval Running");
}, 2000);

console.log("End");

// Output:
// Start
// End
// Interval Running (repeatedly)

// ==================================================
// 6. STORING INTERVAL ID
// ==================================================

const intervalId = setInterval(() => {
  console.log("Running...");
}, 1000);

// console.log(intervalId)
// intervalId stores the timer identifier.

// ==================================================
// ? 7. CLEARINTERVAL()
// ==================================================

/*
CONCEPT:
clearInterval() stops a running interval.
*/

const timer = setInterval(() => {
  console.log("Timer Running");
}, 1000);

// Stop the interval after 5 seconds.
setTimeout(() => {
  clearInterval(timer);
  console.log("Timer Stopped");
}, 5000);

// Output:
// Timer Running
// Timer Running
// Timer Running
// Timer Running
// Timer Stopped

// ==================================================
// 8. PRACTICAL EXAMPLE: COUNTER
// ==================================================

let count = 1;

const counter = setInterval(() => {
  console.log(count);
  count++;

  if (count > 5) {
    clearInterval(counter);
    console.log("Counter Completed");
  }
}, 1000);

// Output:
// 1
// 2
// 3
// 4
// 5
// Counter Completed

// ==================================================
// 9. PRACTICAL EXAMPLE: DIGITAL CLOCK
// ==================================================

const clock = setInterval(() => {
  console.log(new Date().toLocaleTimeString());
}, 1000);

// Displays current time every second.

// Stop when needed:
// clearInterval(clock);

// ==================================================
// 10. SETINTERVAL WITH CONSOLE TIMER
// ==================================================

console.time("Interval Duration");

let number = 1;

const interval = setInterval(() => {
  console.log("Execution:", number);

  if (number === 3) {
    clearInterval(interval);

    console.timeEnd("Interval Duration");
  }

  number++;
}, 1000);

// ==================================================
// 11. SETINTERVAL WITH ZERO DELAY
// ==================================================

let i = 0;

const fastTimer = setInterval(() => {
  console.log(i++);

  if (i === 3) {
    clearInterval(fastTimer);
  }
}, 0);

// Output:
// 0
// 1
// 2

// Note: Zero delay does not mean immediate execution.
// The runtime schedules repeated timer tasks.

// ==================================================
// QUICK REVISION
// ==================================================

/*
1. setInterval()
   -> Repeatedly executes a callback.

2. clearInterval()
   -> Stops a running interval.

3. Interval ID
   -> Identifies the scheduled interval.

4. Delay
   -> Specified in milliseconds.

5. Callback
   -> Function executed repeatedly.

6. Asynchronous
   -> Does not block synchronous code.

7. Return value
   -> Timer ID.

8. Zero delay
   -> Does not guarantee immediate execution.

INTERVIEW NOTE:
setInterval() schedules repeated callback execution.
Actual execution may be delayed if the event loop
or call stack is busy.
====================================================
*/
