
/*
================================================================
             05. EVENT OBJECT & EVENT LISTENER
================================================================

TOPICS:
1. Event Object
2. Event Object Properties
3. Event Object Methods
4. Event Listener
5. addEventListener()
6. removeEventListener()
7. Practical Examples
================================================================
*/


// ================================================================
//                    1. EVENT OBJECT
// ================================================================

//! DEFINITION:
// An Event Object is an object automatically created by the
// browser whenever an event occurs.
//
// It contains information about the event, such as:
// - Which event occurred.
// - Which HTML element triggered the event.
// - Which keyboard key was pressed.
// - Mouse pointer coordinates.
// - Whether default browser behaviour was prevented.
//
//* In simple words:
// The event object provides complete information about
// an event that has occurred.

//? HOW DO WE ACCESS THE EVENT OBJECT?
//
// JavaScript automatically passes the event object as an
// argument to the event handler function.
//
//* Syntax:
// element.addEventListener("event", function(event) {
//     // Access event information here.
// });

//* PRACTICAL EXAMPLE:

const button = document.querySelector("#btn");

button.addEventListener("click", function(event) {

    // The browser automatically provides the event object.
    console.log(event);

});

//? OUTPUT:
// PointerEvent or MouseEvent object containing event details.


// ================================================================
//               2. IMPORTANT EVENT OBJECT PROPERTIES
// ================================================================

//! DEFINITION:
// Event object properties provide information about the
// event, its target element and the interaction performed.

//* COMMON EVENT OBJECT PROPERTIES:

// 1. type
// Returns the type of event that occurred.

button.addEventListener("click", function(event) {

    console.log(event.type);

});

// OUTPUT:
// click


// 2. target
// Returns the element on which the event originally occurred.

button.addEventListener("click", function(event) {

    console.log(event.target);

});

// OUTPUT:
// <button id="btn">Click Me</button>


// 3. currentTarget
// Returns the element whose event listener is currently executing.

button.addEventListener("click", function(event) {

    console.log(event.currentTarget);

});

// OUTPUT:
// <button id="btn">Click Me</button>


// 4. clientX and clientY
// Return the mouse pointer's horizontal and vertical coordinates
// relative to the browser viewport.

document.addEventListener("click", function(event) {

    console.log("X:", event.clientX);
    console.log("Y:", event.clientY);

});


// 5. key
// Returns the value of the keyboard key pressed.
// Mainly used with keyboard events.

document.addEventListener("keydown", function(event) {

    console.log("Pressed Key:", event.key);

});

// OUTPUT:
// Pressed Key: Enter


// 6. code
// Returns the physical key's code on the keyboard.

document.addEventListener("keydown", function(event) {

    console.log("Key Code:", event.code);

});

// OUTPUT:
// Key Code: Enter


// 7. bubbles
// Returns true if the event bubbles through the DOM.

button.addEventListener("click", function(event) {

    console.log(event.bubbles);

});

// OUTPUT:
// true


// 8. cancelable
// Returns true if the event's default action can be prevented.

button.addEventListener("click", function(event) {

    console.log(event.cancelable);

});


// 9. defaultPrevented
// Returns true if the event's default browser action
// has already been prevented.

button.addEventListener("click", function(event) {

    console.log(event.defaultPrevented);

});


// ================================================================
//                  3. EVENT OBJECT METHODS
// ================================================================

//! DEFINITION:
// Event object methods are built-in methods used to control
// event behaviour or browser default actions.

//* 1. preventDefault()
//
// Prevents the browser's default action for an event,
// provided the event is cancelable.
//
// Example:
// Prevent a form from refreshing the page on submission.

const form = document.querySelector("#myForm");

form.addEventListener("submit", function(event) {

    // Prevents the default form submission behaviour.
    event.preventDefault();

    console.log("Form submitted without page reload!");

});


//* 2. stopPropagation()
//
// Stops the event from propagating further through the DOM.
// It does not stop other listeners on the same element.

const box = document.querySelector("#box");

box.addEventListener("click", function(event) {

    event.stopPropagation();

    console.log("Box clicked!");

});


//* 3. stopImmediatePropagation()
//
// Stops event propagation and also prevents other listeners
// on the same element from executing afterward.
//
// Use carefully because it can interfere with other listeners.


// ================================================================
//                    4. EVENT LISTENER
// ================================================================

//! DEFINITION:
// An Event Listener is a mechanism that waits for a specific
// event to occur on an HTML element.
//
// When that event occurs, the registered event handler
// function is executed.
//
//* In simple words:
// An event listener waits for an event and responds to it.

//? WHY DO WE NEED EVENT LISTENERS?
//
// 1. To make webpages interactive.
// 2. To respond to user actions.
// 3. To execute functions when events occur.
// 4. To handle multiple events on the same element.


// ================================================================
//                  5. addEventListener()
// ================================================================

//! DEFINITION:
// addEventListener() is a DOM method used to register an
// event listener on an HTML element.
//
// It allows JavaScript to execute a function whenever
// the specified event occurs.

//* SYNTAX:
//
// element.addEventListener(eventType, eventHandler, options);
//
// PARAMETERS:
//
// 1. eventType:
//    Specifies the event to listen for, such as "click".
//
// 2. eventHandler:
//    Function that executes when the event occurs.
//
// 3. options (optional):
//    Controls how the event listener behaves.
//
//* BASIC EXAMPLE:

const clickBtn = document.querySelector("#clickBtn");

clickBtn.addEventListener("click", function() {

    console.log("Button clicked!");

});

// OUTPUT:
// Button clicked!


// ================================================================
//                6. MULTIPLE EVENT LISTENERS
// ================================================================

//! DEFINITION:
// Multiple event listeners can be attached to the same
// element for the same event type.
//
// All registered listeners are executed when that event occurs.

const multiBtn = document.querySelector("#multiBtn");

multiBtn.addEventListener("click", function() {

    console.log("First listener executed.");

});

multiBtn.addEventListener("click", function() {

    console.log("Second listener executed.");

});

// OUTPUT WHEN BUTTON IS CLICKED:
//
// First listener executed.
// Second listener executed.


// ================================================================
//               7. EVENT LISTENER OPTIONS
// ================================================================

//! DEFINITION:
// Event listener options control how a listener is registered
// and how it behaves during event handling.

//* A. once
//
// Executes the event handler only once.
// After execution, the browser automatically removes the listener.

const onceBtn = document.querySelector("#onceBtn");

onceBtn.addEventListener("click", function() {

    console.log("This message appears only once.");

}, { once: true });


//* B. capture
//
// Determines whether the listener runs during the capturing
// phase instead of the default bubbling phase.
//
// Default value: false.


//* C. passive
//
// Indicates that the event handler will not call
// preventDefault().
//
// Useful for improving scrolling performance in applicable
// touch and wheel event listeners.


// ================================================================
//                  8. removeEventListener()
// ================================================================

//! DEFINITION:
// removeEventListener() is a DOM method used to remove
// a previously registered event listener.
//
// It requires the same event type and the same function
// reference used during registration.

//* SYNTAX:
//
// element.removeEventListener(eventType, eventHandler);

//? WHY DO WE NEED IT?
//
// To prevent unnecessary event handling when a listener
// is no longer required.

//* PRACTICAL EXAMPLE:

const removeBtn = document.querySelector("#removeBtn");

// Define a named event handler function.
function handleClick() {

    console.log("Button clicked!");

}

// Register the event listener.
removeBtn.addEventListener("click", handleClick);

// Remove the previously registered event listener.
removeBtn.removeEventListener("click", handleClick);

//! IMPORTANT:
// Anonymous functions cannot be removed by recreating
// another anonymous function with identical code.
//
// The same function reference must be provided.


// ================================================================
//                  9. PRACTICAL EXAMPLE
// ================================================================

//! SCENARIO:
// Display the clicked element's information using the
// event object and addEventListener().

const practicalBtn = document.querySelector("#practicalBtn");

practicalBtn.addEventListener("click", function(event) {

    console.log("Event Type:", event.type);

    console.log("Target Element:", event.target);

    console.log("Current Target:", event.currentTarget);

    console.log("Event Occurred!");

});


// ================================================================
//                    10. IMPORTANT DIFFERENCES
// ================================================================

//* EVENT OBJECT VS EVENT LISTENER
//
// Event Object:
// Provides information about the event.
//
// Event Listener:
// Waits for a particular event and executes its handler.


//* target VS currentTarget
//
// target:
// The original element where the event occurred.
//
// currentTarget:
// The element whose listener is currently executing.


//* preventDefault() VS stopPropagation()
//
// preventDefault():
// Prevents the browser's default action.
//
// stopPropagation():
// Stops the event from propagating further.


//* addEventListener() VS removeEventListener()
//
// addEventListener():
// Registers an event listener.
//
// removeEventListener():
// Removes a previously registered event listener.


// ================================================================
//                    11. QUICK REVISION
// ================================================================

//! EVENT OBJECT:
// Browser-generated object containing event information.

//! EVENT LISTENER:
// Mechanism that waits for a particular event.

//! addEventListener():
// Registers an event listener.

//! removeEventListener():
// Removes an existing event listener.

//! preventDefault():
// Prevents the default browser action.

//! stopPropagation():
// Stops further event propagation.

//! stopImmediatePropagation():
// Stops propagation and remaining listeners on the same element.

//! once:
// Executes the listener only once.

//! capture:
// Controls whether the listener participates in the capturing
// phase.

//! passive:
// Declares that the listener will not prevent default behaviour.

// ================================================================
//                         END
// ================================================================
