/*
3. Zero Detection & Early Termination System

A financial system scans transaction IDs digit by digit.

Write a program to:
1. Traverse each digit from right to left.
2. Display each digit processed before encountering 0.
3. Stop immediately when 0 is found using break.
4. Count how many digits were processed before termination.
5. If no zero is found, print No Zero Found.

Use loops and break wherever required.

Input: 572049

Output:
Digits Processed: 9 4
Count = 2
Zero Found - Process Stopped

Input: 56789

Output:
Digits Processed: 9 8 7 6 5
Count = 5
No Zero Found
*/

let s = "572049";
let n = s.length;
let count = 0;
let digits=""
let zeroFound = false;

for (let i = n-1; i >= 0; i--) {
  num = Number(s[i]);
  if (num == 0) {
    zeroFound = true;
    break
  }
    digits += num + " ";
  count++;  
}

console.log("Digits Processed:", digits);
console.log("Count =", count);

console.log(
  zeroFound
    ? "Zero Found - Process Stopped"
    : "No Zero Found"
);