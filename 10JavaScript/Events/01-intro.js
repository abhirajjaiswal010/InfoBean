// ========================================================
//                 INTRODUCTION TO EVENTS
// ========================================================

//! DEFINITION:
// An event is an action or occurrence that takes place
// in the browser and can be detected by JavaScript.
//
// JavaScript can execute specific code in response
// to these events.

//? WHY DO WE NEED EVENTS?
// Events make webpages interactive and responsive.
//
// Without events, webpages cannot easily respond to
// user interactions such as clicks, typing, or scrolling.

//* EXAMPLES OF EVENTS:
//
// 1. click      -> User clicks an element.
// 2. dblclick   -> User double-clicks an element.
// 3. mouseover  -> Mouse enters an element.
// 4. keydown    -> User presses a keyboard key.
// 5. keyup      -> User releases a keyboard key.
// 6. input      -> User changes an input value.
// 7. change     -> An input value is committed.
// 8. submit     -> User submits a form.
// 9. load       -> A resource finishes loading.

// ========================================================
//                  PRACTICAL EXAMPLE
// ========================================================

// HTML:
// <button id="clickBtn">Click Me</button>

//! STEP 1: Select the HTML element.
const button = document.getElementById("clickBtn");

//! STEP 2: Attach an event listener.
// addEventListener() listens for a specified event.

//! STEP 3: Define the event handler.
button.addEventListener("click", function () {

    // This code executes whenever the button is clicked.
    console.log("Button was clicked!");

});

//* IMPORTANT:
// Event          -> Action that occurs.
// Event Listener -> Listens for a particular event.
// Event Handler  -> Function executed when event occurs.
// Event Object   -> Contains information about an event.