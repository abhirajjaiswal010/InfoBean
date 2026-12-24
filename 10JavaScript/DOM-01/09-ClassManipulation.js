/*
================================================================================
                         DOM - CLASS MANIPULATION
================================================================================

OVERVIEW:
Class manipulation means dynamically adding, removing, replacing or
toggling CSS classes of HTML elements using JavaScript.

WHY DO WE USE IT?
- To change element appearance dynamically.
- To implement dark mode and light mode.
- To show and hide elements.
- To create interactive buttons and menus.
- To manage active, disabled and selected states.

IMPORTANT PROPERTY:
element.classList

IMPORTANT METHODS:
1. classList.add()
2. classList.remove()
3. classList.toggle()
4. classList.contains()
5. classList.replace()

HTML:
--------------------------------------------------------------------------------

<div id="box" class="container">
    Hello Buddy!
</div>

================================================================================
1. classList
================================================================================

DEFINITION:
classList provides access to the CSS classes assigned to an HTML element.

SYNTAX:
element.classList;

KEY POINTS:
- Returns a DOMTokenList.
- Allows class manipulation without changing the complete class attribute.
- Supports multiple class-related methods.
- Prevents duplicate class tokens.

*/

const box = document.getElementById("box");

console.log(box.classList);

// OUTPUT:
// DOMTokenList ["container"]


/*
================================================================================
2. classList.add()
================================================================================

DEFINITION:
add() adds one or more CSS classes to an HTML element.

SYNTAX:
element.classList.add("className");

KEY POINTS:
- Adds a new class.
- Does not remove existing classes.
- Accepts multiple class names.
- Does not create duplicate class tokens.
- Returns undefined.

*/

box.classList.add("active");

// OUTPUT:
// class="container active"

box.classList.add("highlight", "rounded");

// OUTPUT:
// class="container active highlight rounded"


/*
================================================================================
3. classList.remove()
================================================================================

DEFINITION:
remove() removes one or more specified CSS classes from an element.

SYNTAX:
element.classList.remove("className");

KEY POINTS:
- Removes specified classes.
- Other classes remain unchanged.
- Accepts multiple class names.
- Does not throw an error if the class does not exist.
- Returns undefined.

*/

box.classList.remove("active");

// OUTPUT:
// class="container highlight rounded"

box.classList.remove("highlight", "rounded");

// OUTPUT:
// class="container"


/*
================================================================================
4. classList.toggle()
================================================================================

DEFINITION:
toggle() adds a class if it does not exist and removes it
if it already exists.

SYNTAX:
element.classList.toggle("className");

KEY POINTS:
- Adds the class when absent.
- Removes the class when present.
- Returns true if the class exists after the operation.
- Returns false if the class does not exist after the operation.
- Useful for interactive UI elements.

*/

console.log(box.classList.toggle("active"));

// OUTPUT: true
// active class is added.

console.log(box.classList.toggle("active"));

// OUTPUT: false
// active class is removed.

// FORCE ADD:
box.classList.toggle("active", true);

// active class will always be present.

// FORCE REMOVE:
box.classList.toggle("active", false);

// active class will always be absent.


/*
================================================================================
5. classList.contains()
================================================================================

DEFINITION:
contains() checks whether an element has a specified CSS class.

SYNTAX:
element.classList.contains("className");

KEY POINTS:
- Checks whether a class exists.
- Does not modify the element.
- Returns a boolean value.

*/

console.log(box.classList.contains("container"));

// OUTPUT: true

console.log(box.classList.contains("active"));

// OUTPUT: false


/*
================================================================================
6. classList.replace()
================================================================================

DEFINITION:
replace() replaces an existing class with another class.

SYNTAX:
element.classList.replace("oldClass", "newClass");

KEY POINTS:
- Replaces an existing class token.
- Does not add the new class if the old class is absent.
- Returns true if replacement happens.
- Returns false if the old class does not exist.

*/

console.log(box.classList.replace("container", "card"));

// OUTPUT: true

// HTML:
// <div id="box" class="card"></div>


/*
================================================================================
7. PRACTICAL IMPLEMENTATION - ACTIVE BUTTON
================================================================================

HTML:
--------------------------------------------------------------------------------

<button class="menu">Home</button>
<button class="menu">About</button>
<button class="menu">Contact</button>

CSS:
--------------------------------------------------------------------------------

.menu {
    background-color: lightgray;
    padding: 10px;
}

.active {
    background-color: black;
    color: white;
}

*/

const buttons = document.querySelectorAll(".menu");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons.
        buttons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button.
        button.classList.add("active");

    });

});

// OUTPUT:
// Clicking Home    -> Home becomes active.
// Clicking About   -> About becomes active.
// Clicking Contact -> Contact becomes active.


/*
================================================================================
8. PRACTICAL IMPLEMENTATION - DARK MODE
================================================================================

HTML:
--------------------------------------------------------------------------------

<button id="themeBtn">Toggle Theme</button>

<div id="content">
    <h1>Welcome Buddy!</h1>
    <p>Learning JavaScript DOM.</p>
</div>

CSS:
--------------------------------------------------------------------------------

.dark {
    background-color: #222;
    color: white;
}

*/

const themeBtn = document.getElementById("themeBtn");
const content = document.getElementById("content");

themeBtn.addEventListener("click", function() {

    content.classList.toggle("dark");

});

// OUTPUT:
// First click  -> Dark mode enabled.
// Second click -> Dark mode disabled.
// Third click  -> Dark mode enabled.


/*
================================================================================
9. DIFFERENCE BETWEEN add(), remove() AND toggle()
================================================================================

add():
Adds a specified class.

remove():
Removes a specified class.

toggle():
Adds the class if absent; removes it if present.

EXAMPLE:

box.classList.add("active");
// Class is added.

box.classList.remove("active");
// Class is removed.

box.classList.toggle("active");
// Class presence is switched.


================================================================================
10. COMMON MISTAKES
================================================================================

MISTAKE 1:
box.classList.add(".active");

PROBLEM:
Do not use a dot before the class name.

CORRECT:
box.classList.add("active");


MISTAKE 2:
box.classList.remove("active highlight");

PROBLEM:
Each class must be passed as a separate argument.

CORRECT:
box.classList.remove("active", "highlight");


MISTAKE 3:
box.classList.toggle(".dark");

PROBLEM:
The class name should not contain a dot.

CORRECT:
box.classList.toggle("dark");


MISTAKE 4:
box.classList.add("active");
box.classList.add("active");

PROBLEM:
This does not create duplicate class tokens.
The class remains present only once.


================================================================================
11. INTERVIEW REVISION
================================================================================

Q1. What is classList?
ANS: classList provides methods to access and manipulate CSS classes
     of an HTML element.

Q2. What does add() do?
ANS: It adds one or more CSS classes to an element.

Q3. What does remove() do?
ANS: It removes specified CSS classes from an element.

Q4. What does toggle() do?
ANS: It adds a class if absent and removes it if already present.

Q5. What does contains() return?
ANS: It returns true if the specified class exists; otherwise false.

Q6. What is the return type of toggle()?
ANS: Boolean.

Q7. Can we add multiple classes using add()?
ANS: Yes. Example: element.classList.add("active", "dark", "bold");

Q8. What is the difference between className and classList?
ANS: className accesses or modifies the complete class attribute
     as a string, whereas classList provides methods to manipulate
     individual class tokens.

================================================================================
                         END OF CLASS MANIPULATION
================================================================================
*/