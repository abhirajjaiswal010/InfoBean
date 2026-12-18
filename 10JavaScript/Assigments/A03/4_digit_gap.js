/* 4.Digit Gap Analyzer

A system analyzes the gap between consecutive digits.

Write a program to:

Traverse digits from left to right
Find the absolute difference between current digit and next digit
Display each difference
Count how many differences are greater than 2
Find the maximum difference
If all differences ≤ 2 → print Smooth Number
Else → print Irregular Pattern

Input:
86421

Output:
Differences: 2 2 2 1
Count (>2) = 0
Max Difference = 2
Smooth Number */

let s = "86421";
let maxDiff = -Infinity;
let diff = "";
let count = 0;
let smooth = true;

for (let i = 1; i < s.length; i++) {
  let d = Math.abs(Number(s[i - 1] - Number(s[i])));
  diff += d + " ";

  if (d > 2) {
    count++;
    smooth = false;
  }

  if (d > maxDiff) {
    maxDiff = d;
  }
}

console.log("Difference : " + diff);
console.log("Count (>2) :" + count);
console.log("Max Difference :" + maxDiff);
console.log(smooth ? "Smooth Number" : "Irregular Pattern");
