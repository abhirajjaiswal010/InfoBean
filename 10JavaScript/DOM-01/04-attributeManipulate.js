/*
================================================================================
                    DOM - ATTRIBUTE MANIPULATION
================================================================================

OVERVIEW:
Attribute manipulation allows JavaScript to read, add, update, check,
and remove HTML attributes dynamically.

HTML ATTRIBUTES:
Attributes provide additional information about HTML elements.

EXAMPLE:
<img src="profile.jpg" alt="User Profile">
<input type="text" placeholder="Enter your name">

--------------------------------------------------------------------------------
1. getAttribute()
--------------------------------------------------------------------------------

DEFINITION:
Retrieves the current value of a specified HTML attribute.

SYNTAX:
element.getAttribute("attributeName");

KEY POINTS:
- Reads an attribute from an HTML element.
- Returns the attribute value as a string.
- Returns null if the attribute does not exist.
- Does not modify the element.

RETURN TYPE:
String | null

*/

// HTML: <input id="username" type="text" placeholder="Enter name">

const input = document.getElementById("username");

console.log(input.getAttribute("type"));
// OUTPUT: "text"

console.log(input.getAttribute("placeholder"));
// OUTPUT: "Enter name"

console.log(input.getAttribute("class"));
// OUTPUT: null


/*
--------------------------------------------------------------------------------
2. setAttribute()
--------------------------------------------------------------------------------

DEFINITION:
Adds a new attribute or updates the value of an existing attribute.

SYNTAX:
element.setAttribute("attributeName", "value");

KEY POINTS:
- Creates the attribute if it does not exist.
- Updates the attribute if it already exists.
- Attribute values are converted to strings.
- Modifies the HTML element directly.

RETURN TYPE:
undefined

*/

input.setAttribute("class", "input-box");
input.setAttribute("placeholder", "Enter username");

console.log(input.getAttribute("class"));
// OUTPUT: "input-box"


/*
--------------------------------------------------------------------------------
3. removeAttribute()
--------------------------------------------------------------------------------

DEFINITION:
Removes a specified attribute from an HTML element.

SYNTAX:
element.removeAttribute("attributeName");

KEY POINTS:
- Permanently removes the specified attribute from the element.
- Does nothing if the attribute does not exist.
- Does not remove the HTML element itself.

RETURN TYPE:
undefined

*/

input.removeAttribute("placeholder");

console.log(input.hasAttribute("placeholder"));
// OUTPUT: false


/*
--------------------------------------------------------------------------------
4. hasAttribute()
--------------------------------------------------------------------------------

DEFINITION:
Checks whether an HTML element contains a specified attribute.

SYNTAX:
element.hasAttribute("attributeName");

KEY POINTS:
- Checks only whether the attribute exists.
- Returns true if the attribute exists.
- Returns false if the attribute does not exist.
- Does not modify the element.

RETURN TYPE:
Boolean

*/

console.log(input.hasAttribute("type"));
// OUTPUT: true

console.log(input.hasAttribute("disabled"));
// OUTPUT: false


/*
================================================================================
                    PRACTICAL IMPLEMENTATION
================================================================================

HTML:

<img id="profile" src="old.jpg" alt="Old Profile">
<button id="changeBtn">Change Image</button>

OBJECTIVE:
When the button is clicked:
1. Update the image source.
2. Update the alternative text.
3. Add a CSS class to the image.

*/

const profile = document.getElementById("profile");
const changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click", function () {

    profile.setAttribute("src", "new.jpg");
    profile.setAttribute("alt", "New Profile");
    profile.setAttribute("class", "profile-image");

    console.log("Image attributes updated!");

});

// OUTPUT:
// Image attributes updated!


/*
================================================================================
                  HTML ATTRIBUTES VS DOM PROPERTIES
================================================================================

HTML ATTRIBUTE:
The value specified in the HTML markup.

DOM PROPERTY:
The value exposed by the corresponding JavaScript object property.

HTML:
<input id="name" value="Abhiraj">

*/

const nameInput = document.getElementById("name");

console.log(nameInput.getAttribute("value"));
// OUTPUT: "Abhiraj"

console.log(nameInput.value);
// OUTPUT: "Abhiraj"

// Update the current input value.
nameInput.value = "Rahul";

console.log(nameInput.value);
// OUTPUT: "Rahul"

console.log(nameInput.getAttribute("value"));
// OUTPUT: "Abhiraj"

/*
IMPORTANT:
For input elements, the value attribute represents the initial/default
value, while the value property represents the current input value.
Changing the current value does not necessarily change the attribute.
*/


/*
================================================================================
                         QUICK REVISION
================================================================================

METHOD                  PURPOSE                     RETURN VALUE
--------------------------------------------------------------------------------
getAttribute()          Read an attribute           String / null
setAttribute()          Add or update an attribute  undefined
removeAttribute()       Remove an attribute         undefined
hasAttribute()          Check attribute existence   Boolean

INTERVIEW POINTS:
1. getAttribute() reads; setAttribute() modifies.
2. removeAttribute() deletes an attribute.
3. hasAttribute() checks attribute existence.
4. Attribute values are generally returned as strings.
5. Boolean HTML attributes are based on presence, not the text "true".

================================================================================
                         END OF TOPIC
================================================================================
*/