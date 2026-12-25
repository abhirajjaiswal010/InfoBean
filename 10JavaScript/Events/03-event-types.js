
/*
============================================================
                03. EVENT TYPES IN JAVASCRIPT
============================================================
*/

//! DEFINITION:
// Event types are different categories of events that occur
// in the browser due to user interactions or browser activities.
//
// JavaScript uses these events to detect actions such as
// clicking, typing, scrolling, submitting forms, etc.
//
//* In simple words:
// Event types define WHAT kind of action has occurred.

/*
============================================================
                  1. MOUSE EVENTS
============================================================
*/

//! DEFINITION:
// Mouse events are triggered when a user interacts with
// webpage elements using a mouse or pointing device.

//* COMMON MOUSE EVENTS:
//
// click      -> When an element is clicked.
// dblclick   -> When an element is double-clicked.
// mousedown  -> When a mouse button is pressed.
// mouseup    -> When a mouse button is released.
// mousemove  -> When the mouse pointer moves.
// mouseover  -> When the pointer enters an element or its child.
// mouseout   -> When the pointer leaves an element or its child.
// mouseenter -> When the pointer enters an element.
// mouseleave -> When the pointer leaves an element.

//* PRACTICAL EXAMPLE:

const mouseBtn = document.querySelector("#mouseBtn");

mouseBtn.addEventListener("click", function () {
    console.log("Mouse click event occurred!");
});

//? OUTPUT:
// Mouse click event occurred!

/*
============================================================
                  2. KEYBOARD EVENTS
============================================================
*/

//! DEFINITION:
// Keyboard events are triggered when a user presses or
// releases keys on a keyboard.

//* COMMON KEYBOARD EVENTS:
//
// keydown -> When a keyboard key is pressed.
// keyup   -> When a keyboard key is released.

//* PRACTICAL EXAMPLE:

document.addEventListener("keydown", function (event) {

    // event.key returns the key pressed by the user.
    console.log("Key Pressed:", event.key);

});

//? OUTPUT:
// If the user presses A:
// Key Pressed: a

/*
============================================================
                    3. FORM EVENTS
============================================================
*/

//! DEFINITION:
// Form events occur when a user interacts with HTML form
// elements such as input fields, buttons and dropdowns.

//* COMMON FORM EVENTS:
//
// input  -> When the value of an input changes.
// change -> When a value is committed.
// submit -> When a form is submitted.
// reset  -> When a form is reset.
// focus  -> When an element receives focus.
// blur   -> When an element loses focus.

//* PRACTICAL EXAMPLE:

const username = document.querySelector("#username");

username.addEventListener("input", function () {

    // value property retrieves the current input value.
    console.log("Username:", username.value);

});

//? OUTPUT:
// If the user types Abhi:
// Username: A
// Username: Ab
// Username: Abh
// Username: Abhi

/*
============================================================
              4. WINDOW / DOCUMENT EVENTS
============================================================
*/

//! DEFINITION:
// Window and document events are triggered by browser
// activities or changes in the webpage's state.

//* COMMON WINDOW / DOCUMENT EVENTS:
//
// load             -> A resource or page finishes loading.
// DOMContentLoaded -> HTML parsing is complete and DOM is ready.
// resize           -> Browser viewport dimensions change.
// scroll           -> Document or an element is scrolled.
// beforeunload     -> Document is about to be unloaded.
// visibilitychange -> Document visibility state changes.

//* PRACTICAL EXAMPLE:

window.addEventListener("resize", function () {

    // innerWidth returns the current viewport width.
    console.log("Window Width:", window.innerWidth);

});

//? OUTPUT:
// Window Width: 1366
// (Example value; depends on browser dimensions.)

/*
============================================================
                  5. CLIPBOARD EVENTS
============================================================
*/

//! DEFINITION:
// Clipboard events occur when a user copies, cuts,
// or pastes content using clipboard operations.

//* COMMON CLIPBOARD EVENTS:
//
// copy  -> When content is copied.
// cut   -> When content is cut.
// paste -> When content is pasted.

//* PRACTICAL EXAMPLE:

document.addEventListener("copy", function () {

    console.log("Content copied!");

});

//? OUTPUT:
// Content copied!

/*
============================================================
                 6. DRAG AND DROP EVENTS
============================================================
*/

//! DEFINITION:
// Drag and drop events occur when a user drags an element
// or data and drops it into another location.

//* COMMON DRAG AND DROP EVENTS:
//
// dragstart -> Dragging operation begins.
// drag      -> Element is being dragged.
// dragend   -> Dragging operation ends.
// dragenter -> Dragged item enters a drop target.
// dragover  -> Dragged item moves over a drop target.
// dragleave -> Dragged item leaves a drop target.
// drop      -> Dragged item is dropped.

//* PRACTICAL EXAMPLE:
//
// HTML:
// <div id="dragBox" draggable="true">Drag Me</div>

const dragBox = document.querySelector("#dragBox");

dragBox.addEventListener("dragstart", function () {

    console.log("Dragging started!");

});

/*
============================================================
                    7. TOUCH EVENTS
============================================================
*/

//! DEFINITION:
// Touch events are triggered when users interact with
// touch-enabled devices such as smartphones and tablets.

//* COMMON TOUCH EVENTS:
//
// touchstart  -> Finger touches the screen.
// touchmove   -> Finger moves across the screen.
// touchend    -> Finger is removed from the screen.
// touchcancel -> Touch interaction is interrupted.

//* PRACTICAL EXAMPLE:

document.addEventListener("touchstart", function () {

    console.log("Screen touched!");

});

/*
============================================================
                   8. POINTER EVENTS
============================================================
*/

//! DEFINITION:
// Pointer events provide a unified way to handle interactions
// from mouse, touch and pen/stylus input devices.

//* COMMON POINTER EVENTS:
//
// pointerdown   -> Pointer becomes active.
// pointerup     -> Pointer is released.
// pointermove   -> Pointer moves.
// pointerenter  -> Pointer enters an element.
// pointerleave  -> Pointer leaves an element.
// pointercancel -> Pointer interaction is cancelled.

//* PRACTICAL EXAMPLE:

document.addEventListener("pointerdown", function (event) {

    // pointerType identifies the input device.
    console.log("Input Device:", event.pointerType);

});

//? POSSIBLE OUTPUT:
//
// Input Device: mouse
// Input Device: touch
// Input Device: pen

/*
============================================================
                    IMPORTANT CONCEPTS
============================================================
*/

//* 1. MOUSE EVENTS VS POINTER EVENTS
//
// Mouse events primarily handle mouse interactions.
// Pointer events support mouse, touch and pen input.

//* 2. INPUT VS CHANGE
//
// input  -> Fires as the user changes an input value.
// change -> Fires when the value is committed.

//* 3. MOUSEOVER VS MOUSEENTER
//
// mouseover -> Can fire when entering child elements.
// mouseenter -> Does not bubble from child elements.

//* 4. KEYDOWN VS KEYUP
//
// keydown -> Fires when a key is pressed.
// keyup   -> Fires when a key is released.

//! IMPORTANT:
// All these events can generally be handled using
// addEventListener().

//* NOTE:
// These are conceptual categories, not separate event systems.

/*
============================================================
                    QUICK REVISION
============================================================

1. Mouse Events       -> Mouse interactions.
2. Keyboard Events   -> Keyboard interactions.
3. Form Events       -> Form interactions.
4. Window Events     -> Browser and page activities.
5. Clipboard Events  -> Copy, cut and paste.
6. Drag & Drop       -> Dragging and dropping.
7. Touch Events      -> Touchscreen interactions.
8. Pointer Events    -> Mouse, touch and pen interactions.

============================================================
*/
