/*
2. Digit Order Break Analyzer

A number validation system checks whether digits follow a
strictly increasing pattern.

Write a program to:
1. Traverse digits from left to right.
2. Check whether each digit is greater than the previous digit.
3. If the pattern breaks, stop using break.
4. Display the position where the order breaks (1-based index).
5. If no break occurs, print Strictly Increasing Number.

Use loops and break wherever required.

Input: 12357
Output: Strictly Increasing Number

Input: 12342
Output:
Break at position = 4
Not Increasing Number
*/

let s = "123475";
let isStrict = true;

for (let i = 1; i < s.length; i++) {
  if (s[i - 1] > s[i]) {
    isStrict = false;
    console.log("Break At Position : " + (i - 1));

    break;
  }
}

if (!isStrict) {
  console.log("Not Increasing Number");
} else {
  console.log("Strictly Increasing Number ");
}
