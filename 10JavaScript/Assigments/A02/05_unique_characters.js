/* 5. Find the Number of Unique Characters in a String

Password Strength Analyzer

A cybersecurity company checks password strength based on the number of unique characters present.

Passwords containing more unique characters are considered more secure.

Write a Python program to count the number of unique characters in a string.

Input:

```
aabbccdde
```

Output:

```
5
```
 */


let string=prompt("")
let count=0

for(let i=0;i<string.length;i++){
    ch=string.charAt(i)
    if(string[i-1]!=ch){
        count++
    }
}
alert(count);
