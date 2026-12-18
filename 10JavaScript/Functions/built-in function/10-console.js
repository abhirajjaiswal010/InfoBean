
/*
====================================================
10 - JAVASCRIPT CONSOLE METHODS
====================================================

CONCEPT:
Console methods help developers debug JavaScript
and inspect application behavior.

NOTE:
The Console API is provided by the host environment,
commonly the browser or Node.js.
*/


// ==================================================
// 1. console.log()
// ==================================================

// Display general information.

console.log("Hello JavaScript");


// ==================================================
// 2. console.info()
// ==================================================

// Display informational messages.

console.info("User logged in successfully");


// ==================================================
// 3. console.warn()
// ==================================================

// Display warning messages.

console.warn("Storage space is getting low");


// ==================================================
// 4. console.error()
// ==================================================

// Display error messages.

console.error("Unable to connect to server");


// ==================================================
// 5. console.debug()
// ==================================================

// Display debugging information.
// Visibility depends on console filtering.

console.debug("Debugging application");


// ==================================================
// 6. console.table()
// ==================================================

// Display arrays or objects in table format.

const users = [
    { id: 1, name: "Abhiraj", role: "Developer" },
    { id: 2, name: "Rahul", role: "Designer" },
    { id: 3, name: "Aman", role: "Tester" }
];

console.table(users);


// ==================================================
// 7. console.clear()
// ==================================================

// Clear the console.


// console.clear();


// ==================================================
// 8. console.count()
// ==================================================

// Count how many times a particular label executes.

console.count("Login");
console.count("Login");
console.count("Login");


// ==================================================
// 9. console.countReset()
// ==================================================

// Reset a particular counter.

console.countReset("Login");

console.count("Login");


// ==================================================
// 10. console.time()
// ==================================================

// Start measuring execution time.

console.time("Loop Execution");

for (let i = 0; i < 100000; i++) {
    // Example operation
}

console.timeEnd("Loop Execution");


// ==================================================
// 11. console.timeLog()
// ==================================================

// Display elapsed time without stopping the timer.

console.time("Process");

for (let i = 0; i < 10000; i++) {
    // Example operation
}

console.timeLog("Process");

console.timeEnd("Process");


// ==================================================
// 12. console.group()
// ==================================================

// Group related console messages.

console.group("User Details");

console.log("Name: Abhiraj");
console.log("Role: Developer");
console.log("Status: Active");

console.groupEnd();


// ==================================================
// 13. console.groupCollapsed()
// ==================================================

// Create a collapsed message group.

console.groupCollapsed("API Response");

console.log("Status: 200");
console.log("Message: Success");

console.groupEnd();


// ==================================================
// 14. console.assert()
// ==================================================

// Display an error message when condition is false.

const age = 17;

console.assert(age >= 18, "User must be 18 or older");


// ==================================================
// 15. console.trace()
// ==================================================

// Display the current call stack.

function first() {
    second();
}

function second() {
    console.trace("Function call trace");
}

first();


// ==================================================
// 16. console.dir()
// ==================================================

// Display an object's properties in an interactive
// hierarchical format where supported.

const user = {
    name: "Abhiraj",
    skills: ["JavaScript", "Python", "Java"]
};

console.dir(user);


// ==================================================
// IMPORTANT RULES
// ==================================================

/*
1. console.log() is used for general output.
2. console.warn() displays warnings.
3. console.error() displays errors.
4. console.table() helps inspect structured data.
5. console.time() and console.timeEnd() measure time.
6. console.count() tracks execution counts.
7. console.group() organizes related messages.
8. console.assert() reports failed conditions.
9. console.trace() displays a call stack.
10. Console methods are debugging tools.

PROFESSIONAL SDE FOCUS:
- Debugging application behavior
- Inspecting API responses
- Tracking execution flow
- Measuring performance
- Understanding errors and call stacks

IMPORTANT:
Do not use console.log() as a replacement for
proper production logging and monitoring systems.

====================================================
*/
