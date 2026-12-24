/*
================================================================================
                         DOM - ADDING ELEMENTS
================================================================================

OVERVIEW:
JavaScript allows us to dynamically create and insert HTML elements
into an existing DOM structure.

IMPORTANT METHODS:
1. append()
2. appendChild()
3. prepend()

BEFORE STARTING:
createElement() creates a new HTML element in memory.
The element becomes visible on the webpage after insertion into the DOM.

HTML DEMO:
--------------------------------------------------------------------------------

<div id="container">
    <h2>Existing Heading</h2>
</div>

================================================================================
1. createElement()
================================================================================

DEFINITION:
createElement() creates a new HTML element specified by its tag name.

SYNTAX:
document.createElement("tagName");

KEY POINTS:
- Creates an element in memory.
- Does not automatically add it to the webpage.
- You must insert it using append(), appendChild(), prepend(), etc.

RETURN TYPE:
HTMLElement (for standard HTML elements).

*/

const container = document.getElementById("container");

const paragraph = document.createElement("p");

paragraph.textContent = "This is a new paragraph.";

console.log(paragraph);

// OUTPUT:
// <p>This is a new paragraph.</p>

// NOTE:
// The paragraph is created but is not yet visible on the webpage.


/*
================================================================================
2. append()
================================================================================

DEFINITION:
append() inserts one or more nodes or text values at the END
of the selected parent element.

SYNTAX:
parentElement.append(element);
parentElement.append("text");
parentElement.append(element1, element2, "text");

KEY POINTS:
- Adds content at the end of the parent.
- Accepts multiple nodes and text values.
- Accepts both Node objects and strings.
- Does not return a value (undefined).
- Can insert an element or plain text.

RETURN TYPE:
undefined

HTML BEFORE:
<div id="container">
    <h2>Existing Heading</h2>
</div>

*/

const newParagraph = document.createElement("p");

newParagraph.textContent = "Added using append()";

container.append(newParagraph);

// OUTPUT IN BROWSER:
/*
<div id="container">
    <h2>Existing Heading</h2>
    <p>Added using append()</p>
</div>
*/

// Adding multiple elements and text together.

const heading = document.createElement("h3");
const span = document.createElement("span");

heading.textContent = "New Heading";
span.textContent = "New Span";

container.append(heading, span, " Normal text");

// OUTPUT:
// All three items are inserted at the end of container.


/*
================================================================================
3. appendChild()
================================================================================

DEFINITION:
appendChild() inserts a specified NODE at the END of the parent element.

SYNTAX:
parentElement.appendChild(childNode);

KEY POINTS:
- Adds one Node at a time.
- Accepts only Node objects, not plain strings.
- Moves an existing node instead of creating a duplicate.
- Returns the inserted Node.
- If the node already has a parent, it is moved from its old position.

RETURN TYPE:
Node (the appended child).

*/

const list = document.createElement("ul");

const item = document.createElement("li");

item.textContent = "JavaScript";

const returnedNode = list.appendChild(item);

console.log(list);

// OUTPUT:
// <ul><li>JavaScript</li></ul>

console.log(returnedNode);

// OUTPUT:
// <li>JavaScript</li>

// appendChild() returns the inserted element.
console.log(returnedNode === item);

// OUTPUT:
// true


/*
================================================================================
4. prepend()
================================================================================

DEFINITION:
prepend() inserts one or more nodes or text values at the BEGINNING
of the selected parent element.

SYNTAX:
parentElement.prepend(element);
parentElement.prepend("text");
parentElement.prepend(element1, element2, "text");

KEY POINTS:
- Adds content at the beginning of the parent.
- Accepts multiple nodes and strings.
- Can insert elements and plain text.
- Does not return a value (undefined).
- Existing children are shifted after the new content.

RETURN TYPE:
undefined

HTML BEFORE:
<div id="container">
    <h2>Existing Heading</h2>
</div>

*/

const firstParagraph = document.createElement("p");

firstParagraph.textContent = "Added using prepend()";

container.prepend(firstParagraph);

// OUTPUT IN BROWSER:
/*
<div id="container">
    <p>Added using prepend()</p>
    <h2>Existing Heading</h2>
</div>
*/


/*
================================================================================
                 DIFFERENCE BETWEEN APPEND METHODS
================================================================================

FEATURE              append()       appendChild()     prepend()
--------------------------------------------------------------------------------
Insertion position   End            End               Beginning
Accepts Nodes        Yes            Yes               Yes
Accepts strings      Yes            No                Yes
Multiple arguments   Yes            No                Yes
Return value         undefined      Inserted Node     undefined
Moves existing node  Yes            Yes               Yes

IMPORTANT:
append() and prepend() can accept strings.
appendChild() requires a Node object.

================================================================================
                       PRACTICAL IMPLEMENTATION
================================================================================

OBJECTIVE:
Create a list dynamically and insert multiple list items.

HTML:
--------------------------------------------------------------------------------

<ul id="skills"></ul>

--------------------------------------------------------------------------------
JAVASCRIPT:
*/

const skills = document.getElementById("skills");

// Create first list item.
const skill1 = document.createElement("li");
skill1.textContent = "Java";

// Create second list item.
const skill2 = document.createElement("li");
skill2.textContent = "Python";

// Create third list item.
const skill3 = document.createElement("li");
skill3.textContent = "JavaScript";

// Add JavaScript at the end.
skills.append(skill3);

// Add Java and Python at the beginning.
skills.prepend(skill1, skill2);

// FINAL OUTPUT:
/*
<ul id="skills">
    <li>Java</li>
    <li>Python</li>
    <li>JavaScript</li>
</ul>
*/


/*
================================================================================
                         COMMON MISTAKES
================================================================================

MISTAKE 1:
container.appendChild("Hello");

PROBLEM:
appendChild() does not accept a plain string.

CORRECT:
container.append("Hello");

OR:
container.appendChild(document.createTextNode("Hello"));


MISTAKE 2:
const p = document.createElement("p");
p.textContent = "Hello";

PROBLEM:
Creating an element alone does not add it to the DOM.

CORRECT:
container.append(p);


MISTAKE 3:
container.appendChild(p, h2);

PROBLEM:
appendChild() accepts only one argument.

CORRECT:
container.append(p, h2);

================================================================================
                         INTERVIEW REVISION
================================================================================

Q1. How do you create a new HTML element?
ANS: Using document.createElement().

Q2. Difference between append() and appendChild()?
ANS: append() accepts nodes and strings, including multiple arguments.
     appendChild() accepts one Node and returns the inserted Node.

Q3. Which method inserts an element at the beginning?
ANS: prepend().

Q4. Which method returns the inserted Node?
ANS: appendChild().

Q5. Can appendChild() insert a string?
ANS: No. It accepts Node objects only.

Q6. What happens when an existing DOM element is appended again?
ANS: It moves from its previous position to the new position.

================================================================================
                         END OF TOPIC
================================================================================
*/