/*
=========================================================
          DOM - SELECTING HTML ELEMENTS
=========================================================

DOM (Document Object Model):
DOM represents an HTML document as a tree of objects.
JavaScript uses DOM to access and manipulate HTML elements.

HTML DEMO:
---------------------------------------------------------

<h1 id="heading">Hello World</h1>

<div class="card">Card 1</div>
<div class="card">Card 2</div>
<div class="card">Card 3</div>

<p>First Paragraph</p>
<p>Second Paragraph</p>

=========================================================
? 1. getElementById()
=========================================================

DEFINITION:
Selects an HTML element using its unique ID.

SYNTAX:
document.getElementById("idName");

PROPERTIES:
- Selects an element by ID.
- Returns a single HTML element.
- Returns null if no matching ID exists. ya koi error nhi it null
- ID is generally expected to be unique.

OUTPUT:
HTML element or null.

*/

const heading = document.getElementById("heading");

console.log(heading);
// Output: <h1 id="heading">Hello World</h1>

console.log(heading.textContent);
// Output: Hello World


/*
=========================================================
? 2. getElementsByClassName()
=========================================================

DEFINITION:
Selects all HTML elements having the specified class name.

SYNTAX:
document.getElementsByClassName("className");

PROPERTIES:
- Selects multiple elements.
- Returns an HTMLCollection.
- HTMLCollection is LIVE.
- Access elements using index.
- Does not directly support forEach(). HOF

OUTPUT:
HTMLCollection.

*/

const cards = document.getElementsByClassName("card");

console.log(cards);
// Output: HTMLCollection(3) [div.card, div.card, div.card]

console.log(cards[0]);
// Output: <div class="card">Card 1</div>

console.log(cards.length);
// Output: 3


/*
=========================================================
3. getElementsByTagName()
=========================================================

DEFINITION:
Selects all HTML elements using their tag name.

SYNTAX:
document.getElementsByTagName("tagName");

PROPERTIES:
- Selects elements by HTML tag.
- Returns an HTMLCollection.
- Collection is LIVE.
- Access elements using index.
- Can select tags like p, div, h1, span.

OUTPUT:
HTMLCollection.

*/

const paragraphs = document.getElementsByTagName("p");

console.log(paragraphs);
// Output: HTMLCollection(2) [p, p]

console.log(paragraphs[0]);
// Output: <p>First Paragraph</p>

console.log(paragraphs.length);
// Output: 2


/*
=========================================================
4. querySelector()
=========================================================

DEFINITION:
Selects the FIRST HTML element matching a CSS selector.

SYNTAX:
document.querySelector("CSS selector");

PROPERTIES:
- Supports CSS selectors.
- Selects only the first matching element.
- Returns a single element.
- Returns null if no match is found.
- Use # for ID and . for class.

OUTPUT:
HTML element or null.

*/

const firstCard = document.querySelector(".card");

console.log(firstCard);
// Output: <div class="card">Card 1</div>

const headingBySelector = document.querySelector("#heading");

console.log(headingBySelector);
// Output: <h1 id="heading">Hello World</h1>


/*
=========================================================
? 5. querySelectorAll()
=========================================================

DEFINITION:
Selects ALL HTML elements matching a CSS selector.

SYNTAX:
document.querySelectorAll("CSS selector");

PROPERTIES:
- Supports CSS selectors.
- Selects multiple elements.
- Returns a STATIC NodeList.
- Supports forEach().
- Access elements using index.
- Returns an empty NodeList if no match exists.

OUTPUT:
NodeList.

*/

const allCards = document.querySelectorAll(".card");

console.log(allCards);
// Output: NodeList(3) [div.card, div.card, div.card]

console.log(allCards[0]);
// Output: <div class="card">Card 1</div>

console.log(allCards.length);
// Output: 3

allCards.forEach((card) => {
    console.log(card.textContent);
});

// Output:
// Card 1
// Card 2
// Card 3


/*
=========================================================
6. HTMLCollection vs NodeList
=========================================================

HTMLCollection:
- Returned by getElementsByClassName().
- Returned by getElementsByTagName().
- LIVE collection.
- Contains HTML elements.
- Access using index.

NodeList:
- Returned by querySelectorAll().
- STATIC collection in this case.
- Supports forEach().
- Access using index.

IMPORTANT:
Not every NodeList is static.
childNodes returns a live NodeList.

=========================================================
7. CSS SELECTOR SYNTAX
=========================================================

#heading             -> Select by ID
.card                -> Select by class
p                    -> Select by tag
div .card            -> Descendant selector
div > p              -> Direct child selector
input[type="text"]   -> Attribute selector
.card, p             -> Multiple selectors

=========================================================
8. COMMON MISTAKES
=========================================================

!WRONG:
document.getElementById("#heading");

CORRECT:
document.getElementById("heading");

Reason: ID is passed without #.

WRONG:
document.getElementsByClassName(".card");

CORRECT:
document.getElementsByClassName("card");

Reason: Class name is passed without .

WRONG:
document.querySelectorAll(".card").textContent;

CORRECT:
document.querySelectorAll(".card").forEach(card => {
    console.log(card.textContent);
});

Reason: querySelectorAll() returns a collection,
not a single HTML element.

=========================================================
9. QUICK INTERVIEW REVISION
=========================================================

Q1. Which method selects a single element by ID?
Ans: getElementById().

Q2. Which methods return HTMLCollection?
Ans: getElementsByClassName() and getElementsByTagName().

Q3. Which method returns the first CSS selector match?
Ans: querySelector().

Q4. Which method returns all CSS selector matches?
Ans: querySelectorAll().

Q5. Which collection is LIVE?
Ans: HTMLCollection.

Q6. Which collection is STATIC?
Ans: NodeList returned by querySelectorAll().

Q7. What happens if an element is not found?
Ans: Single-element selectors return null.
     Multiple-element selectors return empty collections.

=========================================================
              END OF DOM SELECTORS
=========================================================
*/