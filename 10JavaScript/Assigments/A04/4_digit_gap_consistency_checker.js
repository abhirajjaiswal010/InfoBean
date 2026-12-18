/*
4. Digit Gap Consistency Checker

A number analysis system checks whether the gap between
digits follows a consistent pattern.

Write a program to:
1. Find the absolute difference between first two digits.
2. Compare this difference with all next adjacent digit differences.
3. If any difference is not equal to the first difference,
   stop using break.
4. Display the initial gap.
5. Display whether all gaps are same or not.

Input: 8642
Output:
Initial Gap = 2
Consistent Pattern

Input: 97531
Output:
Initial Gap = 2
Consistent Pattern

Input: 5321
Output:
Initial Gap = 2
Pattern Break Detected
*/

let s = "97531";
let diff = Math.abs(Number(s[0]) - Number(s[1]));

let isConsistent = true;

for (let i = 1; i < s.length - 1; i++) {
  let adj_diff = Math.abs(Number(s[i] - Number(s[i + 1])));

  if (adj_diff != diff) {
    isConsistent = false;
    break;
  }
}

console.log("Initial Difference =", diff);
console.log(isConsistent ? "Consistent Pattern" : "Inconsistent Pattern");
