// ========================================================
//                  EVENT HANDLING
// ========================================================

//! DEFINITION:
// Event handling is the process of responding to events
// by executing a specific block of JavaScript code.
//
// For example:
// When a user clicks a button, JavaScript executes
// a function to perform the required operation.

//? HOW DOES EVENT HANDLING WORK?
//
// 1. An event occurs (e.g., button click).
// 2. JavaScript detects the event.
// 3. The registered event handler gets executed.
// 4. The required operation is performed.

// ========================================================
//              THREE WAYS OF EVENT HANDLING
// ========================================================

//* 1. INLINE EVENT HANDLING
//
// The event handler is written directly inside
// the HTML element using an event attribute.
//
// HTML:
// <button onclick="showMessage()">Click Me</button>
//
// JavaScript:

function showMessage() {
    console.log("Button clicked using inline event handling!");
}

//? Disadvantage:
// HTML and JavaScript become tightly coupled.
// It is difficult to maintain in large applications.

// ========================================================

//* 2. DOM EVENT HANDLING (EVENT PROPERTY)
//
// An event handler can be assigned directly to a DOM
// element using an event property such as onclick.
//
// HTML:
// <button id="btn">Click Me</button>

const btn = document.getElementById("btn");

// Assign a function to the onclick event property.
btn.onclick = function () {
    console.log("Button clicked using DOM event handling!");
};

//? Important:
// Assigning another function to onclick replaces
// the previously assigned handler.

// ========================================================

//* 3. addEventListener() METHOD
//
// This is the recommended modern approach for
// attaching event handlers to DOM elements.
//
//? Syntax:
//* element.addEventListener("event", handlerFunction);
//
// HTML:
// <button id="eventBtn">Click Me</button>

const eventBtn = document.getElementById("eventBtn");

// Register a click event listener.
eventBtn.addEventListener("click", function () {

    console.log("Button clicked using addEventListener!");

});

//* ADVANTAGES:
//
// 1. Multiple handlers can be attached to the same event.
// 2. HTML and JavaScript remain separate.
// 3. Provides options such as once, capture and passive.

// ========================================================
//                    IMPORTANT NOTES
// ========================================================

//! addEventListener() is generally preferred because
// it provides more flexibility and better code organization.
//
//? What happens if we register two click listeners?

eventBtn.addEventListener("click", function () {
    console.log("First handler executed");
});

eventBtn.addEventListener("click", function () {
    console.log("Second handler executed");
});

//* OUTPUT WHEN BUTTON IS CLICKED:
//
// First handler executed
// Second handler executed

// Both handlers execute because addEventListener()
// allows multiple listeners for the same event.