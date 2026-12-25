
/*
================================================================
          06. addEventListener() & removeEventListener()
================================================================

TOPICS:
1. addEventListener()
2. Syntax and Parameters
3. Attaching Named Functions
4. Attaching Anonymous Functions
5. Multiple Event Handlers
6. Event Listener Options
7. removeEventListener()
8. Removing Event Handlers
9. Practical Examples
================================================================
*/


// ================================================================
//                     1. addEventListener()
// ================================================================

//! DEFINITION:
// addEventListener() is a built-in DOM method used to attach
// an event handler to an HTML element.
//
// It tells the browser to execute a specified function whenever
// a particular event occurs on that element.
//
//* In simple words:
// It attaches a function that responds to a particular event.

//? WHY DO WE USE addEventListener()?
//
// 1. To make webpages interactive.
// 2. To respond to user actions.
// 3. To attach multiple handlers to the same event.
// 4. To keep HTML and JavaScript separate.
// 5. To control event behaviour using options.


// ================================================================
//                       2. SYNTAX
// ================================================================

//! SYNTAX:
//
// element.addEventListener(eventType, eventHandler, options);
//
// PARAMETERS:
//
// 1. eventType:
//    A string specifying which event to listen for.
//    Example: "click", "mouseover", "keydown".
//
// 2. eventHandler:
//    A function that executes when the event occurs.
//
// 3. options (optional):
//    An object or boolean that controls listener behaviour.
//
//* BASIC EXAMPLE:

const button = document.querySelector("#btn");

button.addEventListener("click", function() {

    console.log("Button clicked!");

});

//? OUTPUT:
// Button clicked!


// ================================================================
//              3. ATTACHING A NAMED FUNCTION
// ================================================================

//! DEFINITION:
// A named function can be passed as an event handler
// by using its function reference.
//
//* EXAMPLE:

const namedBtn = document.querySelector("#namedBtn");

// Define a separate function.
function showMessage() {

    console.log("Hello! Button was clicked.");

}

// Attach the function reference as an event handler.
namedBtn.addEventListener("click", showMessage);

//? IMPORTANT:
//
// showMessage  -> Passes the function reference.
// showMessage() -> Executes the function immediately.
//
// Do not use parentheses when passing a function reference
// as an event handler.


// ================================================================
//            4. ATTACHING AN ANONYMOUS FUNCTION
// ================================================================

//! DEFINITION:
// An anonymous function is a function without a name.
//
// It can be directly passed as an event handler.

//* EXAMPLE:

const anonymousBtn = document.querySelector("#anonymousBtn");

anonymousBtn.addEventListener("click", function() {

    console.log("Anonymous function executed!");

});

//? WHEN TO USE?
//
// Use anonymous functions when the handler logic is small
// and does not need to be reused elsewhere.


// ================================================================
//                5. MULTIPLE EVENT HANDLERS
// ================================================================

//! DEFINITION:
// addEventListener() allows multiple event handlers to be
// attached to the same element for the same event type.
//
// Each registered handler executes when the event occurs.

//* EXAMPLE:

const multiBtn = document.querySelector("#multiBtn");

multiBtn.addEventListener("click", function() {

    console.log("First handler executed.");

});

multiBtn.addEventListener("click", function() {

    console.log("Second handler executed.");

});

multiBtn.addEventListener("click", function() {

    console.log("Third handler executed.");

});

//? OUTPUT:
//
// First handler executed.
// Second handler executed.
// Third handler executed.


// ================================================================
//                  6. EVENT LISTENER OPTIONS
// ================================================================

//! DEFINITION:
// Event listener options control how an event listener
// behaves when it is registered.

//* A. ONCE
//
// Executes the handler only one time.
// After execution, the browser automatically removes it.

const onceBtn = document.querySelector("#onceBtn");

onceBtn.addEventListener("click", function() {

    console.log("This message appears only once.");

}, { once: true });


//* B. CAPTURE
//
// Determines whether the event listener executes during
// the capturing phase.
//
// Default value: false.
//
// true  -> Capturing phase.
// false -> Bubbling phase.

const captureBtn = document.querySelector("#captureBtn");

captureBtn.addEventListener("click", function() {

    console.log("Capture listener executed.");

}, { capture: true });


//* C. PASSIVE
//
// Indicates that the event handler will not call
// preventDefault().
//
// Useful for improving scrolling performance in applicable
// touch and wheel event listeners.

document.addEventListener("wheel", function() {

    console.log("Mouse wheel moved.");

}, { passive: true });


//* D. SIGNAL
//
// An AbortSignal can be used to remove an event listener
// when its associated AbortController is aborted.

const controller = new AbortController();

document.addEventListener("click", function() {

    console.log("Signal-based listener executed.");

}, { signal: controller.signal });

// Remove the listener by aborting its controller.
controller.abort();


// ================================================================
//                    7. removeEventListener()
// ================================================================

//! DEFINITION:
// removeEventListener() is a built-in DOM method used to
// remove a previously registered event listener.
//
// It stops the specified handler from responding to
// future occurrences of that event.
//
//* In simple words:
// addEventListener() attaches a handler.
// removeEventListener() detaches that handler.


// ================================================================
//                        8. SYNTAX
// ================================================================

//! SYNTAX:
//
// element.removeEventListener(eventType, eventHandler, options);
//
// PARAMETERS:
//
// 1. eventType:
//    The event type used during registration.
//
// 2. eventHandler:
//    The exact function reference used during registration.
//
// 3. options (optional):
//    The capture setting must match the registration setting.


// ================================================================
//              9. REMOVING A NAMED FUNCTION
// ================================================================

//* PRACTICAL EXAMPLE:

const removeBtn = document.querySelector("#removeBtn");

// Define a named event handler.
function handleClick() {

    console.log("Button clicked!");

}

// Attach the event handler.
removeBtn.addEventListener("click", handleClick);

// Remove the same event handler.
removeBtn.removeEventListener("click", handleClick);

//? RESULT:
//
// Clicking the button will not execute handleClick()
// because its listener has been removed.

//! IMPORTANT:
// The same function reference must be used for both
// addEventListener() and removeEventListener().


// ================================================================
//       10. WHY ANONYMOUS FUNCTIONS CANNOT BE REMOVED EASILY
// ================================================================

//* EXAMPLE:

const anotherBtn = document.querySelector("#anotherBtn");

// Register an anonymous function.
anotherBtn.addEventListener("click", function() {

    console.log("Button clicked!");

});

// This does NOT remove the previous listener.
anotherBtn.removeEventListener("click", function() {

    console.log("Button clicked!");

});

//? WHY?
//
// Both anonymous functions are different function objects.
// Even though their code is identical, their references differ.
//
//* SOLUTION:
// Store the function in a variable or use a named function
// so that the same reference can be reused.


// ================================================================
//                 11. PRACTICAL EXAMPLE
// ================================================================

//! SCENARIO:
// Create a button that can attach and remove a click handler.
//
// HTML:
// <button id="actionBtn">Click Me</button>
// <button id="addBtn">Add Listener</button>
// <button id="removeActionBtn">Remove Listener</button>

const actionBtn = document.querySelector("#actionBtn");
const addBtn = document.querySelector("#addBtn");
const removeActionBtn = document.querySelector("#removeActionBtn");

// Define the event handler.
function performAction() {

    console.log("Action button was clicked!");

}

// Attach the listener when Add Listener is clicked.
addBtn.addEventListener("click", function() {

    actionBtn.addEventListener("click", performAction);

    console.log("Event listener attached.");

});

// Remove the listener when Remove Listener is clicked.
removeActionBtn.addEventListener("click", function() {

    actionBtn.removeEventListener("click", performAction);

    console.log("Event listener removed.");

});

//? WORKING:
//
// 1. Click Add Listener.
// 2. Click Action Button -> Message appears.
// 3. Click Remove Listener.
// 4. Click Action Button -> No message appears.


// ================================================================
//                   12. IMPORTANT DIFFERENCES
// ================================================================

//* addEventListener() VS removeEventListener()
//
// addEventListener():
// Registers an event handler.
//
// removeEventListener():
// Removes a previously registered event handler.
//
//* NAMED FUNCTION VS ANONYMOUS FUNCTION
//
// Named Function:
// Can be reused and easily removed using its reference.
//
// Anonymous Function:
// Useful for short, one-time handler logic.
// Cannot be removed by creating another identical function.
//
//* onclick VS addEventListener()
//
// onclick:
// Assigning another handler replaces the previous handler.
//
// addEventListener():
// Allows multiple handlers for the same event type.


// ================================================================
//                     13. QUICK REVISION
// ================================================================

//! addEventListener():
// Attaches an event handler to an HTML element.
//
//! removeEventListener():
// Removes a previously registered event handler.
//
//! eventType:
// Specifies the event to listen for.
//
//! eventHandler:
// Function executed when the event occurs.
//
//! once:
// Automatically removes the listener after its first execution.
//
//! capture:
// Controls capturing-phase registration.
//
//! passive:
// Indicates that the listener will not call preventDefault().
//
//! signal:
// Allows an AbortController to control listener removal.
//
//! IMPORTANT:
// To remove a listener correctly, use the same event type,
// function reference and matching capture setting.

// ================================================================
//                           END
// ================================================================
