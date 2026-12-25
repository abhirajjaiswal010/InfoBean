
/*
================================================================
                    08. FORM EVENTS
================================================================
*/

//! DEFINITION:
// Form events are events triggered when a user interacts
// with HTML form elements such as input, textarea, select,
// checkbox, radio buttons and forms.
//
//* COMMON FORM EVENTS:
//
// submit -> When a form is submitted.
// reset  -> When a form is reset.
// input  -> When an input value changes.
// change -> When an element's value is committed.
// focus  -> When an element receives focus.
// blur   -> When an element loses focus.


// ================================================================
//                      1. INPUT EVENT
// ================================================================

//! DEFINITION:
// The input event fires whenever the user changes the value
// of an input, textarea or other editable form control.
//
//* EXAMPLE:

const username = document.querySelector("#username");

username.addEventListener("input", function(event) {

    console.log("Current Value:", event.target.value);

});

//? OUTPUT:
// Typing Abhi:
// Current Value: A
// Current Value: Ab
// Current Value: Abh
// Current Value: Abhi


// ================================================================
//                      2. CHANGE EVENT
// ================================================================

//! DEFINITION:
// The change event fires when the user commits a value change.
// Its timing depends on the type of form element.
//
//* EXAMPLE:

const course = document.querySelector("#course");

course.addEventListener("change", function(event) {

    console.log("Selected Course:", event.target.value);

});

//? OUTPUT:
// Selected Course: JavaScript


// ================================================================
//                      3. SUBMIT EVENT
// ================================================================

//! DEFINITION:
// The submit event fires when a form is submitted,
// such as by clicking a submit button or pressing Enter.
//
//* EXAMPLE:

const form = document.querySelector("#myForm");

form.addEventListener("submit", function(event) {

    // Prevent the browser's default form submission.
    event.preventDefault();

    console.log("Form Submitted Successfully!");

});

//? OUTPUT:
// Form Submitted Successfully!


// ================================================================
//                      4. RESET EVENT
// ================================================================

//! DEFINITION:
// The reset event fires when a form is reset.
// It can be triggered using a reset button or form.reset().
//
//* EXAMPLE:

form.addEventListener("reset", function() {

    console.log("Form Reset Successfully!");

});


// ================================================================
//                      5. FOCUS EVENT
// ================================================================

//! DEFINITION:
// The focus event fires when an element receives focus,
// such as when a user clicks inside an input field.
//
//* EXAMPLE:

username.addEventListener("focus", function() {

    console.log("Input field is focused!");

});


// ================================================================
//                      6. BLUR EVENT
// ================================================================

//! DEFINITION:
// The blur event fires when an element loses focus,
// such as when a user moves away from an input field.
//
//* EXAMPLE:

username.addEventListener("blur", function() {

    console.log("Input field lost focus!");

});


// ================================================================
//                      7. SELECT EVENT
// ================================================================

//! DEFINITION:
// The select event fires when the user selects some text
// inside an input or textarea element.
//
//* EXAMPLE:

username.addEventListener("select", function() {

    console.log("Text selected!");

});


// ================================================================
//                   8. FORM VALIDATION
// ================================================================

//! DEFINITION:
// Form validation is the process of checking user input
// before accepting or submitting form data.
//
//* EXAMPLE:

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = username.value.trim();

    if (name === "") {

        console.log("Username is required!");

    } else {

        console.log("Welcome:", name);

    }

});


// ================================================================
//                     QUICK REVISION
// ================================================================

//! input:
// Fires whenever the value changes during user input.

//! change:
// Fires when a value change is committed.

//! submit:
// Fires when a form is submitted.

//! reset:
// Fires when a form is reset.

//! focus:
// Fires when an element receives focus.

//! blur:
// Fires when an element loses focus.

//! select:
// Fires when text is selected inside an input or textarea.

//* IMPORTANT:
// input and change are not identical.
// input generally fires during editing,
// whereas change fires when the value is committed.
