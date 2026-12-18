
/*
====================================================
09 - JAVASCRIPT BROWSER APIs
====================================================

CONCEPT:
Browser APIs are features provided by the browser
that allow JavaScript to interact with the browser.

WHY USE THEM?
1. Interact with HTML elements.
2. Communicate with backend servers.
3. Store data in the browser.
4. Execute code after a delay.
5. Display browser dialogs.
6. Read and manipulate URLs.

NOTE:
Browser APIs are provided by the browser,
not all are part of ECMAScript.
*/


// ==================================================
// 1. DIALOG APIs
// ==================================================

// alert() - Display a message.

alert("Welcome to JavaScript!");


// confirm() - Ask for confirmation.
// Returns true or false.

let result = confirm("Do you want to continue?");

if (result) {
    console.log("User clicked OK");
} else {
    console.log("User clicked Cancel");
}


// prompt() - Take input from the user.
// Returns a string or null.

let username = prompt("Enter your username:");

if (username !== null) {
    console.log("Welcome", username);
} else {
    console.log("User cancelled the prompt");
}


// ==================================================
// 2. DOM API
// ==================================================

// Select an HTML element.

const heading = document.querySelector("#heading");

// Change its text.

if (heading) {
    heading.textContent = "Welcome to JavaScript";
}


// Select an element using ID.

const button = document.getElementById("submitBtn");


// ==================================================
// 3. FETCH API
// ==================================================

// Fetch data from a backend API.

async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        console.log(users);

    } catch (error) {
        console.error(error.message);
    }
}

// Call when required:
// getUsers();


// ==================================================
// 4. LOCAL STORAGE
// ==================================================

// Stores data across browser sessions.

localStorage.setItem("username", "Abhiraj");

const storedUsername = localStorage.getItem("username");

console.log(storedUsername);

localStorage.removeItem("username");

// localStorage.clear();


// ==================================================
// 5. SESSION STORAGE
// ==================================================

// Stores data for the current tab session.

sessionStorage.setItem("theme", "dark");

const theme = sessionStorage.getItem("theme");

console.log(theme);

sessionStorage.removeItem("theme");


// ==================================================
// 6. SET TIMEOUT
// ==================================================

// Executes a function after a delay.

setTimeout(() => {
    console.log("Executed after 2 seconds");
}, 2000);


// ==================================================
// 7. SET INTERVAL
// ==================================================

// Executes a function repeatedly.

let count = 1;

const intervalId = setInterval(() => {
    console.log(count);

    count++;

    if (count > 5) {
        clearInterval(intervalId);
    }

}, 1000);


// ==================================================
// 8. CLEAR TIMEOUT
// ==================================================

// Cancels a scheduled timeout.

const timeoutId = setTimeout(() => {
    console.log("This message will not execute");
}, 5000);

clearTimeout(timeoutId);


// ==================================================
// 9. URL API
// ==================================================

// Create and inspect a URL.

const url = new URL(
    "https://example.com/products?id=101&category=books"
);

console.log(url.hostname);
console.log(url.pathname);
console.log(url.search);


// ==================================================
// 10. URL SEARCH PARAMS
// ==================================================

// Read query parameters.

const params = new URLSearchParams(url.search);

console.log(params.get("id"));
console.log(params.get("category"));


// Add a query parameter.

params.set("page", "2");

console.log(params.toString());


// ==================================================
// 11. NAVIGATOR API
// ==================================================

// Access browser information.

console.log(navigator.language);
console.log(navigator.onLine);


// ==================================================
// 12. LOCATION API
// ==================================================

// Access current page URL information.

console.log(window.location.href);
console.log(window.location.hostname);
console.log(window.location.pathname);


// ==================================================
// 13. CLIPBOARD API
// ==================================================

// Copy text to clipboard.
// Usually requires a secure context and permission.

async function copyText() {
    try {
        await navigator.clipboard.writeText(
            "Hello JavaScript"
        );

        console.log("Text copied successfully");

    } catch (error) {
        console.error("Clipboard access failed");
    }
}


// ==================================================
// IMPORTANT RULES
// ==================================================

/*
1. alert() displays a message and returns undefined.
2. confirm() returns true or false.
3. prompt() returns a string or null.
4. localStorage persists across browser sessions.
5. sessionStorage is scoped to a tab session.
6. Storage APIs store values as strings.
7. fetch() returns a Promise.
8. fetch() does not reject automatically for HTTP
   errors such as 404 or 500. Check response.ok.
9. setTimeout() executes once.
10. setInterval() executes repeatedly.
11. clearTimeout() cancels a timeout.
12. clearInterval() cancels an interval.
13. URLSearchParams manages query parameters.
14. Clipboard API generally requires a secure context.
15. Avoid storing sensitive credentials in localStorage.

PROFESSIONAL SDE FOCUS:
- DOM manipulation and events
- Fetch API and HTTP requests
- Local Storage and Session Storage
- Timers and asynchronous operations
- URL and URLSearchParams
- AbortController
- Browser security and permissions

====================================================
*/
