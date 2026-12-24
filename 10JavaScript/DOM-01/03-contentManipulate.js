/*
=========================================================
          DOM - CONTENT MANIPULATION
=========================================================

DEFINITION:
Content manipulation means accessing and modifying the
text or HTML content of an HTML element using JavaScript.

THREE IMPORTANT PROPERTIES:
1. innerHTML
2. innerText
3. textContent

HTML DEMO:
---------------------------------------------------------

<div id="box">
    Hello <b>Buddy</b>!
    <span style="display:none">Hidden Text</span>
</div>

=========================================================
1. innerHTML
=========================================================

DEFINITION:
innerHTML gets or sets the HTML markup inside an element.

PROPERTIES:
- Reads HTML content including HTML tags.
- Can insert new HTML elements.
- Parses assigned strings as HTML.
- Can create security risks (XSS) with untrusted input.

SYNTAX:
element.innerHTML;
element.innerHTML = "HTML Content";

*/

const box = document.getElementById("box");

console.log(box.innerHTML);

// OUTPUT:
// Hello <b>Buddy</b>!
// <span style="display:none">Hidden Text</span>

// Setting HTML content
box.innerHTML = "<h2>Welcome Buddy!</h2>";

// OUTPUT IN BROWSER:
// Welcome Buddy! (as an h2 heading)


// =========================================================
// 2. innerText
// =========================================================

/*
DEFINITION:
innerText gets or sets the rendered, visible text of an element.

PROPERTIES:
- Returns visible, rendered text.
- Ignores text hidden using CSS display:none.
- Considers CSS styling and layout.
- Setting it replaces the element's content with plain text.
- May trigger layout calculation when reading.

SYNTAX:
element.innerText;
element.innerText = "New Text";

*/

const box2 = document.getElementById("box");

// Assuming original HTML demo is restored
console.log(box2.innerText);

// OUTPUT:
// Hello Buddy!

// Hidden Text is not included because display:none.

box2.innerText = "JavaScript DOM";

// OUTPUT IN BROWSER:
// JavaScript DOM


// =========================================================
// 3. textContent
// =========================================================

/*
DEFINITION:
textContent gets or sets all text content inside an element,
including text from hidden elements.

PROPERTIES:
- Returns all descendant text content.
- Includes hidden text.
- Does not parse HTML tags.
- Setting it inserts plain text, not HTML.
- Generally faster than innerText because it does not
  calculate rendered layout.

SYNTAX:
element.textContent;
element.textContent = "New Text";

*/

const box3 = document.getElementById("box");

// Assuming original HTML demo is restored
console.log(box3.textContent);

// OUTPUT:
// Hello Buddy! Hidden Text

box3.textContent = "<h2>Hello Buddy!</h2>";

// OUTPUT IN BROWSER:
// <h2>Hello Buddy!</h2>

// IMPORTANT:
// HTML tags are displayed as plain text,
// not converted into an actual heading.


// =========================================================
// 4. DIFFERENCE BETWEEN ALL THREE
// =========================================================

/*
HTML:
<div id="demo">
    Hello <b>Buddy</b>!
    <span style="display:none">Hidden Text</span>
</div>

---------------------------------------------------------
PROPERTY       | WHAT IT RETURNS
---------------------------------------------------------
innerHTML      | HTML markup + hidden content
innerText      | Visible rendered text only
textContent    | All text including hidden text
---------------------------------------------------------

EXAMPLE OUTPUT (FORMATTED):

innerHTML:
Hello <b>Buddy</b>!
<span style="display:none">Hidden Text</span>

innerText:
Hello Buddy!

textContent:
Hello Buddy! Hidden Text

---------------------------------------------------------
SETTING CONTENT:
---------------------------------------------------------

innerHTML:
Parses HTML tags.

innerText:
Inserts plain text.

textContent:
Inserts plain text.

=========================================================
5. PRACTICAL DEMO
=========================================================

HTML:
---------------------------------------------------------

<h1 id="heading">Original Heading</h1>

<button id="btn1">Change Using innerHTML</button>
<button id="btn2">Change Using innerText</button>
<button id="btn3">Change Using textContent</button>

JavaScript:
---------------------------------------------------------
*/

// const heading = document.getElementById("heading");

// document.getElementById("btn1").addEventListener("click", () => {
//     heading.innerHTML = "<span>HTML Changed</span>";
// });

// document.getElementById("btn2").addEventListener("click", () => {
//     heading.innerText = "Text Changed";
// });

// document.getElementById("btn3").addEventListener("click", () => {
//     heading.textContent = "Content Changed";
// });


// =========================================================
// 6. COMMON MISTAKES
// =========================================================

/*
MISTAKE 1:
element.textContent = "<h1>Hello</h1>";

RESULT:
Displays <h1>Hello</h1> as plain text.

MISTAKE 2:
element.innerHTML = userInput;

RISK:
Untrusted HTML can cause Cross-Site Scripting (XSS).

BETTER:
element.textContent = userInput;

MISTAKE 3:
Expecting innerText to return hidden text.

RESULT:
Text hidden with display:none is excluded from innerText.

=========================================================
7. INTERVIEW QUESTIONS
=========================================================

Q1. Difference between innerHTML and textContent?
Ans: innerHTML reads or parses HTML markup, whereas
     textContent reads or inserts plain text.

Q2. Which property returns hidden text?
Ans: textContent.

Q3. Which property returns only rendered visible text?
Ans: innerText.

Q4. Which property can create HTML elements?
Ans: innerHTML.

Q5. Which property is safer for inserting user-provided text?
Ans: textContent.

Q6. Which property considers CSS layout?
Ans: innerText.

=========================================================
              END OF CONTENT MANIPULATION
=========================================================
*/