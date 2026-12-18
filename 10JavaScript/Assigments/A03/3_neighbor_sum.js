/* 3.
Digit Neighbor Sum Analyzer

A system analyzes the relationship between a digit and its immediate neighbors.

Write a program to:

Traverse digits from left to right (ignore first and last digit)
For each digit, calculate sum of its adjacent digits
! Check if current digit is equal to the sum of its neighbors
Display such digits
Count how many such digits exist
If none found → print No Matching Digit
Else → print Neighbor Sum Pattern Found

Input:
121314

Output:
Matching Digits: 2 
Count = 1
Neighbor Sum Pattern Found
 */

let s = "121314";
let matchDigit = "";
let count = 0;

for (let i = 1; i <= s.length - 2; i++) {
  let sum = Number(s[i - 1]) + Number(s[i - 1]);

  if (sum == Number(s[i])) {
    matchDigit += s[i] + " ";
    count += 1;
  }
}

console.log("Match Digit : " + matchDigit);
console.log("Count : " + count);

if (matchDigit !== "") {
  console.log("Neighbor Sum Pattern Found");
} else {
  console.log("No Matching Digit");
}
