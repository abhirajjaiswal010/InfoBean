/*
1. Digit Product Analyzer System

A data analytics company studies patterns in numeric transaction IDs.

Write a program to:
1. Find the product of every pair of adjacent digits.
2. Display all the products.
3. Find the sum of all products.
4. Find the smallest product value.
5. If sum is divisible by total digits, print Stable Number.
   Otherwise print Unstable Number.

Use loops wherever required.

Input: 57294

Output:
Products: 35 14 18 36
Sum = 103
Smallest = 14
Unstable Number
*/

let s = "57294";
let product = "";
let sum = 0;
let small = Infinity;
let n = s.length;

for (let i = 1; i < s.length; i++) {
  let p = Number(s[i - 1]) * Number(s[i]);
  product += p + " ";

  sum += p;

  if (small > p) {
    small = p;
  }
}

console.log("Products:", product);
console.log("Sum =", sum);
console.log("Smallest =", small);
console.log(sum % n == 0 ? "Stable Number" : "Unstable Number");
