/*
================================================================================
                         DOM - WINDOW OBJECT
                         WINDOW VS DOCUMENT
================================================================================

OVERVIEW:
The Window object represents the browser window or tab.
It is the global object in browser-side JavaScript.

The Document object represents the HTML document loaded inside
the browser window.

IMPORTANT:
window = Browser environment
document = Webpage / HTML structure

RELATIONSHIP:
window
   |
   └── document
          |
          └── html
                |
                ├── head
                |
                └── body

================================================================================
1. WINDOW OBJECT
================================================================================

DEFINITION:
The window object represents the browser window and provides access
to browser-related features such as timers, dialogs, location,
history, storage and the DOM document.

SYNTAX:
window.property
window.method()

KEY POINTS:
- It is the global object in browser JavaScript.
- Contains the document object.
- Provides browser-related APIs.
- Controls browser window-related operations.
- Global variables declared with var at the top level of a classic
  script become properties of window.
- Top-level let and const declarations do not become window properties.

IMPORTANT PROPERTIES:
1. window.document
2. window.innerWidth
3. window.innerHeight
4. window.location
5. window.history
6. window.localStorage

IMPORTANT METHODS:
1. window.alert()
2. window.confirm()
3. window.prompt()
4. window.setTimeout()
5. window.setInterval()
6. window.open()
7. window.close()

*/

// Browser window dimensions.
console.log(window.innerWidth);
console.log(window.innerHeight);

// Access current URL.
console.log(window.location.href);

// Access browser history object.
console.log(window.history);

// Access document.
console.log(window.document);

// OUTPUT:
// Browser viewport width
// Browser viewport height
// Current webpage URL
// History object
// HTML document


/*
================================================================================
2. DOCUMENT OBJECT
================================================================================

DEFINITION:
The document object represents the HTML document loaded in the browser.
It provides methods and properties to access, create, modify and
remove HTML elements.

SYNTAX:
document.property
document.method()

KEY POINTS:
- It is a property of the window object.
- Represents the current HTML document.
- Provides access to the DOM tree.
- Used to select and manipulate HTML elements.
- Helps dynamically modify webpage content and structure.

IMPORTANT PROPERTIES:
1. document.title
2. document.body
3. document.head
4. document.URL
5. document.documentElement

IMPORTANT METHODS:
1. document.getElementById()
2. document.getElementsByClassName()
3. document.querySelector()
4. document.querySelectorAll()
5. document.createElement()
6. document.createTextNode()
7. document.write()

*/

// Access webpage title.
console.log(document.title);

// Access body element.
console.log(document.body);

// Access head element.
console.log(document.head);

// Access complete HTML element.
console.log(document.documentElement);

// Access webpage URL.
console.log(document.URL);

// OUTPUT:
// Current webpage title
// <body>...</body>
// <head>...</head>
// <html>...</html>
// Current webpage URL


/*
================================================================================
3. RELATIONSHIP BETWEEN WINDOW AND DOCUMENT
================================================================================

IMPORTANT:
document is available inside window.

Therefore:

window.document === document

Both expressions refer to the same Document object.

*/

console.log(window.document === document);

// OUTPUT:
// true

// Access an element using window.document.
const heading1 = window.document.getElementById("heading");

// Access the same element using document.
const heading2 = document.getElementById("heading");

console.log(heading1 === heading2);

// OUTPUT:
// true


/*
================================================================================
4. WINDOW VS DOCUMENT
================================================================================

WINDOW:
- Represents the browser window.
- Provides browser-level functionality.
- Contains document.
- Used for timers, dialogs, history and location.
- Example: window.alert("Hello").

DOCUMENT:
- Represents the loaded HTML document.
- Provides DOM manipulation functionality.
- Exists inside window.
- Used to select and modify HTML elements.
- Example: document.getElementById("heading").

*/

console.log(window);
console.log(document);


/*
================================================================================
5. GLOBAL WINDOW OBJECT
================================================================================

DEFINITION:
In browser JavaScript, window is the global object.
Many browser APIs and global functions are available through it.

IMPORTANT:
The window prefix is optional for many browser global properties
and methods.

EXAMPLE:
window.alert("Hello");
alert("Hello");

Both call the same browser alert function.

*/

window.alert("Welcome Buddy!");

// Equivalent:
alert("Welcome Buddy!");

// Timer example:
window.setTimeout(function() {
    console.log("Hello after 2 seconds");
}, 2000);

// Equivalent:
setTimeout(function() {
    console.log("Hello after 2 seconds");
}, 2000);


/*
================================================================================
6. IMPORTANT WINDOW METHODS
================================================================================

1. alert()
   Displays an alert dialog.

2. confirm()
   Displays a confirmation dialog and returns true or false.

3. prompt()
   Displays an input dialog and returns a string or null.

4. setTimeout()
   Executes a callback once after a specified delay.

5. setInterval()
   Executes a callback repeatedly after a specified interval.

6. open()
   Opens a resource in a new or existing browsing context,
   subject to browser restrictions.

7. scrollTo()
   Scrolls the document to specified coordinates.

*/

// ALERT
window.alert("Hello Buddy!");

// CONFIRM
const result = window.confirm("Do you want to continue?");
console.log(result);

// OUTPUT:
// true or false

// PROMPT
const username = window.prompt("Enter your name");
console.log(username);

// OUTPUT:
// Entered string or null

// SETTIMEOUT
window.setTimeout(function() {
    console.log("Executed after 2 seconds");
}, 2000);

// SETINTERVAL
const timer = window.setInterval(function() {
    console.log("Running repeatedly");
}, 1000);

// Stop interval when required:
window.clearInterval(timer);


/*
================================================================================
7. PRACTICAL IMPLEMENTATION - CHANGE PAGE TITLE
================================================================================

HTML:
--------------------------------------------------------------------------------

<h1 id="heading">Welcome</h1>
<button id="changeBtn">Change Title</button>

*/

const changeBtn = document.getElementById("changeBtn");
const heading = document.getElementById("heading");

changeBtn.addEventListener("click", function() {

    // Change HTML heading.
    heading.textContent = "Hello Abhiraj!";

    // Change browser tab title.
    document.title = "JavaScript DOM Learning";

});

// OUTPUT:
// Heading changes on the webpage.
// Browser tab title also changes.


/*
================================================================================
8. PRACTICAL IMPLEMENTATION - WINDOW DIMENSIONS
================================================================================

window.innerWidth:
Returns the width of the browser viewport.

window.innerHeight:
Returns the height of the browser viewport.

IMPORTANT:
These values represent the viewport dimensions, not the complete
physical screen dimensions.

screen.width and screen.height represent screen dimensions.

*/

console.log("Viewport Width:", window.innerWidth);
console.log("Viewport Height:", window.innerHeight);

console.log("Screen Width:", screen.width);
console.log("Screen Height:", screen.height);

// OUTPUT EXAMPLE:
// Viewport Width: 1366
// Viewport Height: 650
// Screen Width: 1920
// Screen Height: 1080

/*
NOTE:
Output values depend on the user's device and browser window.
*/


/*
================================================================================
9. COMMON MISTAKES
================================================================================

MISTAKE 1:
window.getElementById("heading");

PROBLEM:
getElementById() belongs to document, not window directly.

CORRECT:
document.getElementById("heading");


MISTAKE 2:
document.alert("Hello");

PROBLEM:
alert() is a window method, not a document method.

CORRECT:
window.alert("Hello");


MISTAKE 3:
window.document === window;

PROBLEM:
window.document refers to the Document object.
window refers to the browser Window object.

CORRECT:
window.document === document;
// true


MISTAKE 4:
window.innerWidth === screen.width;

PROBLEM:
Viewport width and screen width represent different dimensions.

CORRECT:
Use window.innerWidth for viewport width.
Use screen.width for screen width.


================================================================================
10. INTERVIEW REVISION
================================================================================

Q1. What is the window object?
ANS: The window object represents the browser window and acts as
     the global object in browser JavaScript.

Q2. What is the document object?
ANS: The document object represents the HTML document loaded inside
     the browser and provides DOM manipulation methods.

Q3. What is the relationship between window and document?
ANS: Document is a property of the window object.
     We can access it using window.document.

Q4. What is the main difference between window and document?
ANS: Window represents the browser environment, whereas document
     represents the webpage's HTML structure.

Q5. Is document a child of window?
ANS: document is an object property of window, not a DOM child node.

Q6. What does window.innerWidth return?
ANS: It returns the width of the browser's layout viewport in CSS pixels.

Q7. Can we use alert() without writing window?
ANS: Yes. alert() is available as a browser global function.

Q8. Which object is used to select HTML elements?
ANS: The document object.

Q9. Which object provides setTimeout()?
ANS: The window object in browser environments.

Q10. What is the difference between screen.width and innerWidth?
ANS: screen.width represents the screen width, whereas innerWidth
      represents the browser viewport width.

================================================================================
                         END OF WINDOW OBJECT
================================================================================
*/