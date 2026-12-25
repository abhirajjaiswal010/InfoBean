
/*
================================================================
                  07. INLINE EVENT HANDLING
================================================================

TOPICS:
1. Inline Event Handling
2. HTML Event Attributes
3. Types of Inline Events
4. Passing Arguments to Event Handlers
5. Accessing the Event Object
6. Advantages and Disadvantages
7. Comparison with addEventListener()
================================================================
*/


// ================================================================
//                 1. INLINE EVENT HANDLING
// ================================================================

//! DEFINITION:
// Inline event handling is a method of handling JavaScript
// events by writing event handler attributes directly
// inside HTML elements.
//
// JavaScript functions are called when the specified
// event occurs on an HTML element.
//
//* In simple words:
// We write the event directly inside the HTML tag.

//? EXAMPLE:
//
// <button onclick="showMessage()">Click Me</button>
//
// When the button is clicked, showMessage() is executed.


// ================================================================
//                 2. HTML EVENT ATTRIBUTES
// ================================================================

//! DEFINITION:
// HTML event attributes are special attributes used to
// specify JavaScript code that executes when a particular
// event occurs on an HTML element.
//
//* COMMON HTML EVENT ATTRIBUTES:
//
// onclick       -> When an element is clicked.
// ondblclick    -> When an element is double-clicked.
// onmouseover   -> When the mouse enters an element.
// onmouseout    -> When the mouse leaves an element.
// onmousedown   -> When a mouse button is pressed.
// onmouseup     -> When a mouse button is released.
// onkeydown     -> When a keyboard key is pressed.
// onkeyup       -> When a keyboard key is released.
// oninput       -> When an input value changes.
// onchange      -> When an input value is committed.
// onsubmit      -> When a form is submitted.
// onfocus       -> When an element receives focus.
// onblur        -> When an element loses focus.
// onload        -> When a resource finishes loading.
// onresize      -> When the browser window is resized.
// onscroll      -> When an element or document is scrolled.


// ================================================================
//                  3. BASIC INLINE EXAMPLE
// ================================================================

//! HTML:
//
// <button onclick="showMessage()">Click Me</button>

// Define the function in JavaScript.

function showMessage() {

    console.log("Button clicked using inline event handling!");

}

//? WORKING:
//
// 1. User clicks the button.
// 2. Browser detects the click event.
// 3. showMessage() function is executed.
//
// OUTPUT:
// Button clicked using inline event handling!


// ================================================================
//               4. WRITING JAVASCRIPT DIRECTLY IN HTML
// ================================================================

//! HTML:
//
// <button onclick="alert('Hello Buddy!')">
//     Click Me
// </button>
//
//? EXPLANATION:
//
// onclick is the HTML event attribute.
// alert() is executed when the button is clicked.
//
//* NOTE:
// JavaScript code can be written directly inside the
// HTML event attribute, but this is not recommended
// for larger applications.


// ================================================================
//                 5. PASSING ARGUMENTS
// ================================================================

//! DEFINITION:
// Inline event attributes can call JavaScript functions
// with arguments when an event occurs.

//! HTML:
//
// <button onclick="greetUser('Abhiraj')">
//     Greet User
// </button>

function greetUser(name) {

    console.log("Hello " + name + "!");

}

//? OUTPUT:
// Hello Abhiraj!


// ================================================================
//                  6. ACCESSING EVENT OBJECT
// ================================================================

//! DEFINITION:
// The event object contains information about the event
// that has occurred.
//
// In inline event handling, the browser provides access
// to the current event through the special `event` value
// in supported inline handler contexts.

//! HTML:
//
// <button onclick="displayEvent(event)">
//     Show Event
// </button>

function displayEvent(event) {

    // Returns the event type.
    console.log("Event Type:", event.type);

    // Returns the element that triggered the event.
    console.log("Target Element:", event.target);

}

//? OUTPUT:
// Event Type: click
// Target Element: <button>Show Event</button>


// ================================================================
//                    7. PRACTICAL EXAMPLES
// ================================================================

//* A. ONCLICK
//
// HTML:
// <button onclick="changeText()">Change Text</button>
// <h2 id="heading">Original Text</h2>

function changeText() {

    document.querySelector("#heading").textContent =
        "Text Changed Successfully!";

}


//* B. ONMOUSEOVER
//
// HTML:
// <p onmouseover="showHover()">Move Mouse Here</p>

function showHover() {

    console.log("Mouse entered the element!");

}


//* C. ONMOUSEOUT
//
// HTML:
// <p onmouseout="showLeave()">Move Mouse Away</p>

function showLeave() {

    console.log("Mouse left the element!");

}


//* D. ONINPUT
//
// HTML:
// <input type="text" oninput="showInput(this.value)">

function showInput(value) {

    console.log("Current Value:", value);

}

//? EXPLANATION:
// this.value accesses the current input element's value.


//* E. ONSUBMIT
//
// HTML:
// <form onsubmit="return validateForm(event)">
//     <input type="text" id="username">
//     <button type="submit">Submit</button>
// </form>

function validateForm(event) {

    event.preventDefault();

    console.log("Form submitted successfully!");

    return false;

}


// ================================================================
//             8. ADVANTAGES OF INLINE EVENT HANDLING
// ================================================================

//* 1. Easy to understand for beginners.
//* 2. Simple to write for small examples.
//* 3. HTML directly shows which event is handled.
//* 4. Useful for understanding basic event concepts.


// ================================================================
//           9. DISADVANTAGES OF INLINE EVENT HANDLING
// ================================================================

//! 1. MIXING HTML AND JAVASCRIPT
// HTML and JavaScript become tightly coupled.

//! 2. CODE MAINTENANCE
// Large projects become difficult to manage.

//! 3. LIMITED EVENT HANDLING
// An inline event handler attribute provides one handler
// for that particular event property on the element.

//! 4. REUSABILITY
// Managing and reusing event logic becomes less convenient.

//! 5. SECURITY
// Inline JavaScript handlers may be restricted by
// Content Security Policy (CSP).


// ================================================================
//             10. INLINE VS addEventListener()
// ================================================================

//* INLINE EVENT HANDLING
//
// <button onclick="showMessage()">Click</button>
//
// JavaScript function is called through an HTML attribute.
//
//* addEventListener()
//
// document.querySelector("button")
//     .addEventListener("click", showMessage);
//
// JavaScript registers the event listener separately.
//
//! IMPORTANT:
// addEventListener() is generally preferred in modern
// JavaScript applications because it provides better
// separation, flexibility and multiple event handlers.


// ================================================================
//                    11. QUICK REVISION
// ================================================================

//! Inline Event Handling:
// Handling events using HTML event attributes.
//
//! HTML Event Attributes:
// Attributes such as onclick, onmouseover and onsubmit.
//
//! onclick:
// Executes JavaScript when an element is clicked.
//
//! this.value:
// Accesses the value of the current input element.
//
//! event:
// Provides information about the current event.
//
//! IMPORTANT:
// Inline event handling is simple for learning, but
// addEventListener() is preferred for professional projects.

// ================================================================
//                           END
// ================================================================
