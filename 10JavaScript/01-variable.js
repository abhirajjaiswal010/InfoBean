//? A variable is a named container used to store data in a program.
//! var -- let -- const

// TODO : 1. Declaration Without Value (Initialization)

/* var a;
console.log(a); // Output: undefined
let b;
console.log(b); // Output: undefined
const c;        // ❌ SyntaxError: Missing initializer in const declaration  */


// TODO : 2. Reassignment (Updating Value)

var a = 1; a = 2; console.log(a);        // Output: 2
let b = 1; b = 2; console.log(b);        // Output: 2
const c = 1; c = 2;                      // ❌ TypeError: Assignment to constant variable 


// TODO : 3. Redeclaration in the Same Scope

var a = 1;
var a = 2;
// console.log(a); // Output: 2
let b = 1;
// let b = 2; // ❌ SyntaxError: Identifier 'b' has already been declared
const c = 1;
// const c = 2; // ❌ SyntaxError: Identifier 'c' has already been declared
var d = 1;
// let d = 2; // ❌ SyntaxError: Identifier 'd' has already been declared

// TODO : 4. Block Scope { } Behavior

{
  var a = 10;
}
console.log(a); // Output: 10 (leaks outside block)
{
  let b = 10;
}
// console.log(b); // ❌ ReferenceError: b is not defined
{
  const c = 10;
}
// console.log(c); // ❌ ReferenceError: c is not defined

// TODO : 5 .Function Scope Behavior

function f() {
  var a = 5;
}
f();
// console.log(a); // ❌ ReferenceError: a is not defined
function f() {
  let b = 5;
}
f();
// console.log(b); // ❌ ReferenceError: b is not defined
function f() {
  const c = 5;
}
f();
// console.log(c); // ❌ ReferenceError: c is not defined

// TODO : 6. Hoisting & Temporal Dead Zone (TDZ)
/* console.log(a);
var a = 5; // Output: undefined
console.log(b);
let b = 5; // ❌ ReferenceError: Cannot access 'b' before initialization
console.log(c);
const c = 5; // ❌ ReferenceError: Cannot access 'c' before initialization */
