
/*
========================================================
             *   JAVASCRIPT DOM NOTES 
               ? 1. document object model - browser define karta hai
               ? 2. document object manipulation - jo hum kar rhe
========================================================
*/

// ======================================================
// *1. WHAT IS DOM?
// ======================================================

/*
DOM stands for Document Object Model.

The DOM is a programming interface that represents an
HTML document as a tree of objects.

JavaScript uses the DOM to access, modify, add, and
remove HTML elements dynamically.

WHY DOM?
- To change HTML content.
- To change CSS styles.
- To handle user interactions.
- To create and delete HTML elements.

IMPORTANT:
HTML creates the structure.
CSS provides the design.
JavaScript manipulates the DOM.
*/


// ======================================================
// 2. DOM TREE STRUCTURE
// ======================================================

/*
Example HTML:

<html>
    <body>
        <h1>Hello World</h1>
        <p>Learning DOM</p>
    </body>
</html>

DOM TREE:

        ! document
              |
            html
              |
            body
           /    \
         h1      p
          |      |
        Text    Text

IMPORTANT TERMS:

- Root Node: document
- Parent Node: body
- Child Nodes: h1, p
- Sibling Nodes: h1 and p
- Element Node: HTML elements
- Text Node: Text inside elements

confusion  -> kab clear hoga -> event bubbling 
*/


// ======================================================
// 3. DOCUMENT OBJECT
// ======================================================

/*
The document object represents the entire HTML document.

It provides methods and properties to access HTML elements.

Examples:
document.title
document.URL
document.body
document.head
document.documentElement
*/

// console.log(document.title);
// console.log(document.URL);
// console.log(document.body);
// console.log(document.head);


// ======================================================
// 4. SELECTING HTML ELEMENTS
// ======================================================

/*
DOM provides different methods to select HTML elements.

1. getElementById()
   Selects an element using its ID.

2. getElementsByClassName()
   Selects elements using their class name.
   Returns a live HTMLCollection.

3. getElementsByTagName()
   Selects elements using their tag name.
   Returns a live HTMLCollection.

4. querySelector()
   Selects the first element matching a CSS selector.

5. querySelectorAll()
   Selects all matching elements.
   Returns a static NodeList.
*/

// Example HTML:
// <h1 id="heading">Hello</h1>
// <p class="description">First paragraph</p>
// <p class="description">Second paragraph</p>

// const heading = document.getElementById("heading");

// const descriptions = document.getElementsByClassName("description");

// const paragraphs = document.getElementsByTagName("p");

// const firstParagraph = document.querySelector(".description");

// const allParagraphs = document.querySelectorAll(".description");

// console.log(heading);
// console.log(descriptions);
// console.log(paragraphs);
// console.log(firstParagraph);
// console.log(allParagraphs);


// ======================================================
// 5. MODIFYING HTML CONTENT
// ======================================================

/*
Three important properties:

1. textContent
   Gets or sets all text content, including hidden text.

2. innerText
   Gets or sets rendered, visible text.

3. innerHTML
   Gets or sets HTML markup inside an element.

IMPORTANT:
Use textContent when inserting plain text.
Be careful with innerHTML when handling untrusted input
because it can introduce XSS vulnerabilities.
*/

// const heading = document.querySelector("h1");

// heading.textContent = "Welcome to JavaScript DOM";

// heading.innerText = "Learning DOM";

// heading.innerHTML = "<span>Hello Buddy!</span>";


// ======================================================
// 6. MODIFYING CSS STYLES
// ======================================================

/*
JavaScript can modify CSS properties using the style object.

CSS property names written in kebab-case become camelCase.

Examples:
background-color -> backgroundColor
font-size        -> fontSize
border-radius    -> borderRadius
*/

// const heading = document.querySelector("h1");

// heading.style.color = "blue";
// heading.style.backgroundColor = "yellow";
// heading.style.fontSize = "30px";
// heading.style.borderRadius = "10px";
// heading.style.padding = "10px";


// ======================================================
// 7. CLASSLIST
// ======================================================

/*
classList provides methods to manage CSS classes.

1. add()       -> Adds a class.
2. remove()    -> Removes a class.
3. toggle()    -> Adds or removes a class.
4. contains()  -> Checks whether a class exists.
5. replace()   -> Replaces one class with another.
*/

// const heading = document.querySelector("h1");

// heading.classList.add("active");
// heading.classList.remove("active");

// heading.classList.toggle("active");

// console.log(heading.classList.contains("active"));

// heading.classList.replace("old-class", "new-class");


// ======================================================
// 8. WORKING WITH ATTRIBUTES
// ======================================================

/*
Attributes provide additional information about HTML elements.

Common methods:

getAttribute()    -> Gets an attribute value.
setAttribute()    -> Sets an attribute value.
removeAttribute() -> Removes an attribute.
hasAttribute()    -> Checks attribute existence.
*/

// const image = document.querySelector("img");

// console.log(image.getAttribute("src"));

// image.setAttribute("alt", "Profile Image");

// image.removeAttribute("title");

// console.log(image.hasAttribute("alt"));


// ======================================================
// 9. CREATING HTML ELEMENTS
// ======================================================

/*
createElement() creates a new HTML element.

appendChild() adds an element at the end of a parent.

append() adds nodes or text at the end.

prepend() adds nodes or text at the beginning.

Before insertion, a newly created element exists only
in memory, not in the visible document.
*/

// const newElement = document.createElement("p");

// newElement.textContent = "This is a new paragraph";

// document.body.appendChild(newElement);

// document.body.prepend(newElement);


// ======================================================
// 10. REMOVING HTML ELEMENTS
// ======================================================

/*
remove() removes an element from the DOM.

removeChild() removes a specific child from its parent.
*/

// const paragraph = document.querySelector("p");

// paragraph.remove();

// Alternative:

// const parent = document.querySelector("div");
// const child = document.querySelector("p");

// parent.removeChild(child);


// ======================================================
// 11. DOM EVENTS
// ======================================================

/*
An event is an action or occurrence detected by the browser.

Examples:
- click
- dblclick
- mouseover
- mouseout
- keydown
- keyup
- input
- change
- submit

addEventListener() attaches an event handler to an element.

Syntax:
element.addEventListener("event", callback);
*/

// const button = document.querySelector("button");

// button.addEventListener("click", function () {
//     console.log("Button clicked!");
// });


// ======================================================
// 12. EVENT OBJECT
// ======================================================

/*
The event object contains information about an event.

Common properties and methods:

event.target
    Element on which the event originated.

event.type
    Type of event.

event.preventDefault()
    Prevents the browser's default action.

event.stopPropagation()
    Stops further propagation of the event.
*/

// const button = document.querySelector("button");

// button.addEventListener("click", function (event) {

//     console.log(event.target);
//     console.log(event.type);

// });


// ======================================================
// 13. EVENT BUBBLING
// ======================================================

/*
Event bubbling means an event travels from the target
element upward through its parent elements.

Example:

<div id="parent">
    <button id="child">Click Me</button>
</div>

When the button is clicked:

1. Button receives the event.
2. Parent div receives the event.
3. Event continues toward document.

Event Delegation:
Instead of attaching listeners to multiple children,
attach one listener to their common parent.
*/

// const parent = document.querySelector("#parent");

// parent.addEventListener("click", function (event) {

//     if (event.target.matches("button")) {
//         console.log("Button clicked using delegation");
//     }

// });


// ======================================================
// 14. DOM TRAVERSAL
// ======================================================

/*
DOM traversal means moving between related DOM nodes.

IMPORTANT PROPERTIES:

parentElement
    Returns the parent element.

children
    Returns child elements.

firstElementChild
    Returns the first child element.

lastElementChild
    Returns the last child element.

nextElementSibling
    Returns the next sibling element.

previousElementSibling
    Returns the previous sibling element.
*/

// const child = document.querySelector("p");

// console.log(child.parentElement);
// console.log(child.children);

// console.log(child.firstElementChild);
// console.log(child.lastElementChild);

// console.log(child.nextElementSibling);
// console.log(child.previousElementSibling);


// ======================================================
// 15. FORMS AND INPUTS
// ======================================================

/*
JavaScript can access and read input values.

value:
Gets or sets the current value of an input element.

submit event:
Triggered when a form is submitted.

preventDefault():
Prevents the default form submission behavior.
*/

// const form = document.querySelector("form");
// const input = document.querySelector("input");

// form.addEventListener("submit", function (event) {

//     event.preventDefault();

//     console.log(input.value);

// });


// ======================================================
// 16. DOMCONTENTLOADED
// ======================================================

/*
DOMContentLoaded fires when the HTML document has been
completely parsed and deferred scripts have executed.

It does not wait for images and other external resources.

Use it when your JavaScript needs DOM elements to be
available before executing.
*/

// document.addEventListener("DOMContentLoaded", function () {

//     console.log("DOM is ready!");

// });


// ======================================================
// 17. PRACTICAL EXAMPLE: BUTTON CLICK
// ======================================================

/*
HTML:

<h1 id="heading">Hello World</h1>
<button id="btn">Change Text</button>

JavaScript:
*/

// const heading = document.querySelector("#heading");
// const button = document.querySelector("#btn");

// button.addEventListener("click", function () {

//     heading.textContent = "Welcome to JavaScript DOM!";

//     heading.style.color = "blue";

// });


// ======================================================
// 18. INTERVIEW REVISION
// ======================================================

/*
Q1. What is DOM?
Ans: DOM is a programming interface that represents
     an HTML document as a tree of objects.

Q2. What is the difference between querySelector()
    and querySelectorAll()?

Ans: querySelector() returns the first matching element.
     querySelectorAll() returns all matching elements
     as a static NodeList.

Q3. Difference between HTMLCollection and NodeList?

Ans: HTMLCollection is generally live, while the
     NodeList returned by querySelectorAll() is static.

Q4. Difference between innerHTML and textContent?

Ans: innerHTML reads or writes HTML markup.
     textContent reads or writes plain text.

Q5. What is event bubbling?

Ans: Event bubbling is the propagation of an event
     from the target element toward its ancestors.

Q6. What is event delegation?

Ans: Event delegation uses a parent element's event
     listener to handle events from its child elements.

Q7. What is DOM manipulation?

Ans: DOM manipulation means dynamically accessing,
     modifying, creating, or removing HTML elements.

Q8. What is preventDefault()?

Ans: It prevents the browser's default action for
     an event, such as a form's normal submission.
*/


// ======================================================
// END OF DOM INTRODUCTION NOTES
// ======================================================
