//!use "console.log" for print
// console.log("hello world ");

// todo : Console log

//? what is console.log()
//& console.log() is a built-in console method used to display messages, variables, objects and debugging information in the browser's Developer Tools console.

let name = "Abhiraj";
let age = 21;

// console.log(name);
// console.log(age);
// console.log("Welcome", name);

//? console.warn()
// console.warn("Your internet connection is slow");

//? console.error()
// console.error("Database connection failed");

//? console.table()
let users = [
  { id: 1, name: "Abhi", age: 21 },
  { id: 2, name: "Rahul", age: 22 },
  { id: 3, name: "Aman", age: 20 },
];

console.table(users);

//? console.time()
// console.time("loop");

for (let i = 0; i < 100000; i++) {
  // Some operation
}

// console.timeEnd("loop");

//? console.count()
/* console.count("Button Click");
console.count("Button Click");
console.count("Button Click"); */

//? console.group()

/* console.group("User Details");

console.log("Name: Abhi");
console.log("Age: 21");
console.log("City: Indore");

console.groupEnd(); */

//! Information
/* Remember these three things:
1. console is an object.
2. log(), warn(), error(), table() are methods.
3. console.log() is not a data type; it is a method used for debugging and displaying output. */