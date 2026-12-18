/*
5. Digit Alternating Sum System

A coding system calculates alternating sum of digits
(add, subtract, add...).

Write a program to:
1. Traverse digits from left to right.
2. Add first digit, subtract second, add third, and so on.
3. Display the final alternating sum.
4. If result is positive, print Positive Pattern.
   Otherwise print Negative Pattern.

Input: 1234
Output:
Result = -2
Negative Pattern

Input: 8642
Output:
Result = 8 X ==> 4
Positive Pattern
*/
let s = "8642";
let sum = Number(s[0]);

for (let i = 1; i < s.length; i++) {
  let num = Number(s[i]);

  if (i % 2 != 0) {
    sum -= num;
  } else {
    sum += num;
  }
}

console.log("Result =",sum);
console.log(sum>-1?"Positive Pattern":"Negative pattern")
