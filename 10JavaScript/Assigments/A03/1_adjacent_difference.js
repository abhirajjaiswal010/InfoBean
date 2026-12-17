/* 1. Adjacent Digit Difference Analyzer

A system analyzes differences between consecutive digits in a number.

Write a program to:

Find the difference between every pair of adjacent digits
Display all differences
Count how many differences are even
Find the largest difference
If all differences are same → print Uniform Difference
Else → print Non-Uniform Pattern

Input:
84261

Output:
Differences: 4 2 4 5
Even Differences Count = 3
Max Difference = 5
Non-Uniform Pattern
 */

let s="84261"
let eveCount=0
let differenes=""
let maxDiff=-Infinity
let checkuniform=true


for (let i=1;i<s.length;i++){
    let diff=Math.abs(s[i]-s[i-1])
    differenes+=diff+" "
    

    if(diff%2==0){
        eveCount++
    }

    if(maxDiff<diff){
        maxDiff=diff
    }

    


}

console.log("Difference :" + differenes)
console.log("Even Difference Count :"+eveCount)
console.log("Max Difference :"+maxDiff)

first=differenes[0]

for(let i=1 ; i<differenes.length;i++){

    if(differenes[i]==" "){
        continue
    }
      if (differenes[i] != first) {
        checkuniform = false;
        break;
    }
}

if (checkuniform) {
    console.log("Uniform Difference");
} else {
    console.log("Non-Uniform Pattern");
}


