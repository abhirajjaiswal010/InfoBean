/* 2. Digit Sum Mirror Checker

A validation system checks symmetry in digit sums.

Write a program to:

Split number into two halves
Find sum of first half digits
Find sum of second half digits
Display both sums
If both sums are equal → print Balanced Number
Else → print Unbalanced Number

Input:
123321

Output:
First Half Sum = 6
Second Half Sum = 6
Balanced Number */

let s="123321"
let first=0
let second=0

for(let i=0;i<s.length/2;i++){
    first+=Number(s[i])
}
console.log("first : " +first);

for(let i=s.length/2;i<s.length;i++){
    second+=Number(s[i])
}
console.log("Second : "+ second)


if (first==second){
    console.log("Balanced Number")
}
else{
    console.log("Not Balanced Number")
}