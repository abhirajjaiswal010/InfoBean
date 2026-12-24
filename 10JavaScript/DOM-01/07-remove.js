/*
================================================================================
                         DOM - REMOVING ELEMENTS
================================================================================

OVERVIEW:
JavaScript allows us to dynamically remove HTML elements from the DOM.

IMPORTANT METHODS:
1. remove()
2. removeChild()

HTML DEMO:
--------------------------------------------------------------------------------

<div id="container">
    <h1 id="heading">Hello Buddy!</h1>
    <p id="description">Learning JavaScript DOM</p>
</div>

================================================================================
1. remove()
================================================================================

DEFINITION:
remove() removes the selected element directly from its parent
and deletes it from the DOM tree.

SYNTAX:
element.remove();

KEY POINTS:
- Removes the selected element from the DOM.
- Does not require selecting the parent element.
- Removes only the selected element, not its parent.
- Can also remove an element from a detached DOM tree.
- Does not return any value.

RETURN TYPE:
undefined

*/

const heading = document.getElementById("heading");

// Remove the heading.
heading.remove();

// OUTPUT IN BROWSER:
/*
<div id="container">
    <p id="description">Learning JavaScript DOM</p>
</div>
*/


/*
================================================================================
2. removeChild()
================================================================================

DEFINITION:
removeChild() removes a specified child node from its parent element.

SYNTAX:
parentElement.removeChild(childElement);

KEY POINTS:
- Requires the parent element.
- Removes the specified child from the parent.
- Returns the removed child node.
- The child must be a descendant of the specified parent.
- Throws NotFoundError if the node is not a child of that parent.

RETURN TYPE:
Node (the removed child node).

*/

const container = document.getElementById("container");
const description = document.getElementById("description");

// Remove the paragraph using its parent.
const removedElement = container.removeChild(description);

console.log(removedElement);

// OUTPUT:
// <p id="description">Learning JavaScript DOM</p>

// The paragraph is removed from the webpage.


/*
================================================================================
3. DIFFERENCE BETWEEN remove() AND removeChild()
================================================================================

remove():
- Called directly on the element.
- Does not require the parent.
- Returns undefined.
- Simple and convenient.

removeChild():
- Called on the parent element.
- Requires the child element as an argument.
- Returns the removed child node.
- Useful when you need the removed node afterward.

EXAMPLE:
*/

// Using remove()
const box1 = document.createElement("div");
container.append(box1);

box1.remove();

// Using removeChild()
const box2 = document.createElement("div");
container.append(box2);

const removedBox = container.removeChild(box2);

console.log(removedBox);
// OUTPUT: <div></div>


/*
================================================================================
4. REMOVING MULTIPLE ELEMENTS
================================================================================

You can remove multiple elements using loops.

HTML:
--------------------------------------------------------------------------------

<ul id="myList">
    <li>JavaScript</li>
    <li>Python</li>
    <li>Java</li>
</ul>

*/

const myList = document.getElementById("myList");

// Select all list items.
const items = document.querySelectorAll("#myList li");

// Remove each list item.
items.forEach(function(item) {
    item.remove();
});

// OUTPUT:
// <ul id="myList"></ul>


/*
================================================================================
5. REMOVING THE LAST CHILD
================================================================================

USEFUL PROPERTY:
lastElementChild

It returns the last child element of a parent.

*/

const list = document.getElementById("myList");

// Check whether a last child exists.
if (list.lastElementChild !== null) {
    list.lastElementChild.remove();
}

// OUTPUT:
// The last list item is removed if one exists.


/*
================================================================================
6. PRACTICAL IMPLEMENTATION - REMOVE A STUDENT CARD
================================================================================

HTML:
--------------------------------------------------------------------------------

<div id="student-container">

    <div class="student-card">
        <h2>Abhiraj</h2>
        <p>B.Tech Computer Science</p>
        <button class="delete-btn">Delete</button>
    </div>

</div>

*/

const studentContainer = document.getElementById("student-container");

const deleteButton = document.querySelector(".delete-btn");

deleteButton.addEventListener("click", function() {

    // Select the student card.
    const studentCard = deleteButton.parentElement;

    // Remove the complete student card.
    studentCard.remove();

});

// OUTPUT:
// Clicking Delete removes the complete student card.


/*
================================================================================
7. IMPORTANT RELATED PROPERTIES
================================================================================

parentElement:
Returns the parent element of an element.

children:
Returns a live HTMLCollection of child elements.

firstElementChild:
Returns the first child element.

lastElementChild:
Returns the last child element.

remove():
Removes the selected element.

removeChild():
Removes a specified child from its parent.

================================================================================
8. COMMON MISTAKES
================================================================================

MISTAKE 1:
const element = document.getElementById("heading");
element.removeChild();

PROBLEM:
removeChild() must be called on the parent and requires a child argument.

CORRECT:
element.parentElement.removeChild(element);


MISTAKE 2:
const parent = document.getElementById("container");
const child = document.getElementById("heading");

child.removeChild(parent);

PROBLEM:
The method is called on the wrong element.

CORRECT:
parent.removeChild(child);


MISTAKE 3:
const parent = document.getElementById("container");
const child = document.getElementById("description");

parent.removeChild(child);

PROBLEM:
If child is not actually a child of parent, NotFoundError is thrown.

CORRECT:
Check the parent-child relationship before removing.


================================================================================
9. INTERVIEW REVISION
================================================================================

Q1. What is remove()?
ANS: remove() directly removes the selected element from the DOM.

Q2. What is removeChild()?
ANS: removeChild() removes a specified child node from its parent.

Q3. What is the main difference between remove() and removeChild()?
ANS: remove() is called on the element itself, whereas removeChild()
     is called on its parent.

Q4. What does removeChild() return?
ANS: It returns the removed child node.

Q5. What happens if removeChild() receives a node that is not
    a child of the specified parent?
ANS: It throws a NotFoundError DOMException.

Q6. Does remove() delete an element permanently from memory?
ANS: No. It detaches the element from the DOM. If JavaScript still
     references it, the element can be reused or reinserted.

Q7. Can a removed element be added back to the DOM?
ANS: Yes. A removed element can be reinserted using append(),
     prepend() or appendChild().

================================================================================
                         END OF REMOVING ELEMENTS
================================================================================
*/