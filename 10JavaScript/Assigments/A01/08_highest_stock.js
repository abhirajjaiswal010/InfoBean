/*
====================================================
8. HIGHEST STOCK AMONG SIX STORAGE UNITS
====================================================

Question:
A warehouse management system needs to identify the
highest stock level among six different storage units
to prioritize dispatch.

The system should take the quantity of items stored in
six units as input.

It should compare all six values using nested conditions
and determine which unit has the maximum stock.

Display the highest stock value among all six units.

Input:
Unit1 = 120
Unit2 = 450
Unit3 = 300
Unit4 = 275
Unit5 = 500
Unit6 = 390

Output:
Highest Stock = 500

NOTE: Complete the assignment using Nested if-else
statements only.
====================================================
*/

let unit1 = Number(prompt("Enter Unit 1 :"));
let unit2 = Number(prompt("Enter Unit 2 :"));
let unit3 = Number(prompt("Enter Unit 3 :"));
let unit4 = Number(prompt("Enter Unit 4 :"));
let unit5 = Number(prompt("Enter Unit 5 :"));
let unit6 = Number(prompt("Enter Unit 6 :"));

/* if (
  unit1 >= unit2 &&
  unit1 >= unit3 &&
  unit1 >= unit4 &&
  unit1 >= unit5 &&
  unit1 >= unit6
) {
  alert(`Unit 1 is greater ${unit1}`);
} else if (
  unit2 >= unit1 &&
  unit2 >= unit3 &&
  unit2 >= unit4 &&
  unit2 >= unit5 &&
  unit2 >= unit6
) {
  alert(`Unit 2 is greater ${unit2}`);
} else if (
  unit3 >= unit1 &&
  unit3 >= unit2 &&
  unit3 >= unit4 &&
  unit3 >= unit5 &&
  unit3 >= unit6
) {
  alert(`Unit 3 is greater ${unit3}`);
} else if (
  unit4 >= unit1 &&
  unit4 >= unit2 &&
  unit4 >= unit3 &&
  unit4 >= unit5 &&
  unit4 >= unit6
) {
  alert(`Unit 4 is greater ${unit4}`);
} else if (
  unit5 >= unit1 &&
  unit5 >= unit2 &&
  unit5 >= unit3 &&
  unit5 >= unit4 &&
  unit5 >= unit5
) {
  alert(`Unit 5 is greater ${unit5}`);
} else {
  alert(`Unit 6 is greater ${unit6}`);
}

 */


let high=unit1

if(unit2>high){
    high=unit2
}
if(unit3>high){
    high=unit3
}
if(unit4>high){
    high=unit4
}
if(unit5>high){
    high=unit5
}
if(unit6>high){
    high=unit6
}

alert(`High value : ${high}`)