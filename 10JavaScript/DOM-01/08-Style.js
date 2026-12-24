/*
================================================================================
                         DOM - CSS MANIPULATION
================================================================================

OVERVIEW:
CSS manipulation through DOM means changing the appearance and styling
of HTML elements dynamically using JavaScript.

JavaScript can:
1. Change inline CSS styles.
2. Add or remove CSS classes.
3. Toggle CSS classes.
4. Check whether a class exists.
5. Read computed CSS styles.
6. Dynamically apply multiple styles.

IMPORTANT PROPERTIES AND METHODS:
1. element.style
2. element.classList.add()
3. element.classList.remove()
4. element.classList.toggle()
5. element.classList.contains()
6. element.classList.replace()
7. window.getComputedStyle()

HTML DEMO:
--------------------------------------------------------------------------------

<div id="box" class="container">
    Hello Buddy!
</div>

================================================================================
1. element.style
================================================================================

DEFINITION:
The style property allows JavaScript to directly access and modify
the inline CSS styles of an HTML element.

SYNTAX:
element.style.property = "value";

KEY POINTS:
- Applies inline CSS directly to an element.
- Uses camelCase instead of CSS kebab-case.
- Changes only inline styles.
- Does not directly modify external or internal stylesheets.

CSS TO JAVASCRIPT:
background-color  -> backgroundColor
font-size         -> fontSize
border-radius     -> borderRadius
margin-top        -> marginTop
text-align        -> textAlign

*/

const box = document.getElementById("box");

// Change background color.
box.style.backgroundColor = "lightblue";

// Change text color.
box.style.color = "black";

// Change font size.
box.style.fontSize = "24px";

// Add padding.
box.style.padding = "20px";

// Add border.
box.style.border = "2px solid black";

// Add border radius.
box.style.borderRadius = "10px";

// OUTPUT:
// The box gets a light-blue background, black text and rounded corners.


/*
================================================================================
2. element.style.cssText
================================================================================

DEFINITION:
cssText allows you to set or read multiple inline CSS declarations
using a single CSS string.

SYNTAX:
element.style.cssText = "property: value; property: value;";

KEY POINTS:
- Sets multiple inline CSS properties together.
- Uses normal CSS property names.
- Assigning cssText replaces existing inline style declarations.
- Avoid using it when you need to preserve existing inline styles.

*/

const box2 = document.getElementById("box");

box2.style.cssText = `
    background-color: orange;
    color: white;
    padding: 20px;
    font-size: 22px;
    border-radius: 10px;
`;

// OUTPUT:
// Multiple inline CSS styles are applied together.


/*
================================================================================
3. classList.add()
================================================================================

DEFINITION:
add() adds one or more CSS classes to an HTML element.

SYNTAX:
element.classList.add("className");

KEY POINTS:
- Adds CSS classes without removing existing classes.
- Accepts multiple class names.
- Does not add duplicate class tokens.

*/

box.classList.add("active");

box.classList.add("highlight", "rounded");

// OUTPUT:
// <div id="box" class="container active highlight rounded">
//     Hello Buddy!
// </div>


/*
================================================================================
4. classList.remove()
================================================================================

DEFINITION:
remove() removes one or more specified CSS classes from an element.

SYNTAX:
element.classList.remove("className");

KEY POINTS:
- Removes only the specified classes.
- Other existing classes remain unchanged.
- Accepts multiple class names.

*/

box.classList.remove("active");

box.classList.remove("highlight", "rounded");

// OUTPUT:
// The specified classes are removed from the element.


/*
================================================================================
5. classList.toggle()
================================================================================

DEFINITION:
toggle() adds a class if it does not exist and removes it
if it already exists.

SYNTAX:
element.classList.toggle("className");

KEY POINTS:
- Adds the class when absent.
- Removes the class when present.
- Returns true if the class is present after the operation.
- Returns false if the class is absent after the operation.
- Useful for dark mode, menus, dropdowns and animations.

*/

box.classList.toggle("active");

// If active does not exist:
// It is added.

// If active already exists:
// It is removed.

// Force adding or removing:
box.classList.toggle("active", true);  // Always add.
box.classList.toggle("active", false); // Always remove.

// OUTPUT:
// Class presence changes according to toggle().


/*
================================================================================
6. classList.contains()
================================================================================

DEFINITION:
contains() checks whether an element has a specified CSS class.

SYNTAX:
element.classList.contains("className");

KEY POINTS:
- Checks class presence.
- Does not modify the element.
- Returns a boolean value.

RETURN TYPE:
Boolean (true / false).

*/

console.log(box.classList.contains("container"));

// OUTPUT:
// true

console.log(box.classList.contains("active"));

// OUTPUT:
// Depends on whether the active class exists.


/*
================================================================================
7. classList.replace()
================================================================================

DEFINITION:
replace() replaces an existing CSS class with a new class.

SYNTAX:
element.classList.replace("oldClass", "newClass");

KEY POINTS:
- Replaces an existing class token.
- Returns true if the old class was found and replaced.
- Returns false if the old class was not found.

*/

box.classList.replace("container", "card");

// OUTPUT:
// The container class is replaced with card.


/*
================================================================================
8. window.getComputedStyle()
================================================================================

DEFINITION:
getComputedStyle() returns the final computed CSS styles of an element
after applying styles from all CSS sources.

SYNTAX:
window.getComputedStyle(element);

KEY POINTS:
- Reads the final computed CSS values.
- Includes styles from external CSS, internal CSS and inline CSS.
- Does not modify CSS.
- Returns a read-only CSSStyleDeclaration object.
- Useful when you need to inspect the actual applied styling.

*/

const computedStyle = window.getComputedStyle(box);

// Read computed background color.
console.log(computedStyle.backgroundColor);

// Read computed font size.
console.log(computedStyle.fontSize);

// Read computed display value.
console.log(computedStyle.display);

// OUTPUT EXAMPLE:
// rgb(173, 216, 230)
// 24px
// block


/*
================================================================================
9. PRACTICAL IMPLEMENTATION - DARK MODE TOGGLE
================================================================================

HTML:
--------------------------------------------------------------------------------

<button id="themeBtn">Toggle Theme</button>

<div id="content">
    <h1>JavaScript DOM</h1>
    <p>Learning CSS manipulation.</p>
</div>

CSS:
--------------------------------------------------------------------------------

.dark-mode {
    background-color: #222;
    color: white;
}

.light-mode {
    background-color: white;
    color: black;
}

*/

const themeButton = document.getElementById("themeBtn");
const content = document.getElementById("content");

// Add initial theme.
content.classList.add("light-mode");

themeButton.addEventListener("click", function() {

    // Remove one theme and add the other.
    if (content.classList.contains("light-mode")) {

        content.classList.replace("light-mode", "dark-mode");

    } else {

        content.classList.replace("dark-mode", "light-mode");

    }

});

// OUTPUT:
// First click  -> Dark mode.
// Second click -> Light mode.
// Third click  -> Dark mode.


/*
================================================================================
10. PRACTICAL IMPLEMENTATION - SHOW / HIDE ELEMENT
================================================================================

HTML:
--------------------------------------------------------------------------------

<button id="hideBtn">Show / Hide</button>

<p id="message">Hello! Welcome to JavaScript DOM.</p>

CSS:
--------------------------------------------------------------------------------

.hidden {
    display: none;
}

*/

const hideButton = document.getElementById("hideBtn");
const message = document.getElementById("message");

hideButton.addEventListener("click", function() {

    message.classList.toggle("hidden");

});

// OUTPUT:
// Click 1 -> Message disappears.
// Click 2 -> Message appears.
// Click 3 -> Message disappears.


/*
================================================================================
11. DIFFERENCE BETWEEN style AND classList
================================================================================

element.style:
- Directly modifies inline CSS.
- Best for dynamically calculated CSS values.
- Example: element.style.width = "200px".

element.classList:
- Adds, removes or toggles predefined CSS classes.
- Best for reusable styling and UI states.
- Example: element.classList.add("active").

BEST PRACTICE:
Prefer classList when applying predefined styles.
Use style when CSS values need to be calculated dynamically.


================================================================================
12. COMMON MISTAKES
================================================================================

MISTAKE 1:
box.style.background-color = "red";

PROBLEM:
CSS property names with hyphens are invalid in dot notation.

CORRECT:
box.style.backgroundColor = "red";


MISTAKE 2:
box.classList.add(".active");

PROBLEM:
classList methods expect the class name without a dot.

CORRECT:
box.classList.add("active");


MISTAKE 3:
box.classList.toggle("active");

PROBLEM:
toggle() changes class presence every time it runs.
It does not simply keep adding the class.

CORRECT:
Use toggle() when you want to switch between two states.


MISTAKE 4:
console.log(box.style.backgroundColor);

PROBLEM:
This reads only the inline background-color value.
It may return an empty string if the style comes from CSS.

CORRECT:
console.log(getComputedStyle(box).backgroundColor);


================================================================================
13. INTERVIEW REVISION
================================================================================

Q1. What is CSS manipulation in DOM?
ANS: It is the process of dynamically changing the appearance of HTML
     elements using JavaScript.

Q2. What is the difference between style and classList?
ANS: style modifies inline CSS properties, whereas classList manages
     CSS classes attached to an element.

Q3. What does classList.toggle() do?
ANS: It adds a class if absent and removes it if already present.

Q4. What does classList.contains() return?
ANS: It returns a boolean indicating whether a specified class exists.

Q5. What is getComputedStyle()?
ANS: It returns the final computed CSS styles applied to an element.

Q6. Does element.style read external CSS?
ANS: No. It primarily accesses inline styles. Use getComputedStyle()
     to read the final applied CSS values.

Q7. What is the difference between add() and replace()?
ANS: add() adds a class, whereas replace() replaces an existing class
     with another class.

Q8. Which approach is preferred for reusable styling?
ANS: classList is generally preferred because CSS classes keep
     styling separate from JavaScript logic.

================================================================================
                         END OF CSS MANIPULATION
================================================================================
*/