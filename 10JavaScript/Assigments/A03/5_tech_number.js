/* 5.
Tech Number Checker

A number is called a Tech Number if:

It has even number of digits
Split it into two equal halves
Add both halves
Square the sum
If result equals original number → Tech Number

Write a program to:

Count digits
If digits are even, split the number
Find sum of both halves
Square the sum
Display intermediate values
Check and print result

Input:
2025

Output:
First Half = 20
Second Half = 25
Sum = 45
Square = 2025
Tech Number 

*/
let s = "2025";
let n = s.length;
let f_half = "";
let s_half = "";
let isTech = null;

if (n % 2 == 0) {
  for (let i = 0; i < n / 2; i++) {
    f_half += s[i];
  }
  for (let i = n / 2; i < n; i++) {
    s_half += s[i];
  }

  let sum = Number(f_half) + Number(s_half);
  let Square = sum * sum;

  if (Square == s) {
    isTech = "Tech Number";
  } else {
    isTech = "Not Tech Number";
  }
  console.log("First Half =", f_half);
  console.log("Second Half =", s_half);
  console.log("Sum =", sum);
  console.log("Square =", Square);
  console.log(isTech);
}
else{
    console.log("Odd number can not perform operations");
    
}
