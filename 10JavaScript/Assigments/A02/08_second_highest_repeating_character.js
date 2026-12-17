/* 8.
Find the Second Highest Repeating Character in a String

Social Media Trend Analysis System

A social media company analyzes hashtags and user comments to identify trending character patterns.

The analytics team wants a Python program to find the character with the second highest frequency in a given string.

This helps detect secondary trending patterns in user activity.

Input:

aaabbbbccddeee

Output:

e

Explanation:

b occurs 4 times → highest
e occurs 3 times → second highest

Condition:

Program should work for both uppercase and lowercase letters.
Spaces should be ignored.
If no second highest frequency exists, print:
Second highest repeating character not found */

let string =prompt("Enter String : ").toLowerCase()
let highest = -Infinity;
let ans = "";
let second = -Infinity;
// let ans = null;

for (let ch of string) {
  // console.log(ch)
  if (ch==" "){
    continue
  }

  let count = 0;
  for (let ch2 of string) {
    if (ch == ch2) {
      count++;
    }
  }
  if (count > highest) {
    second = highest;
    highest = count;
    // ans = ch;
  } else if (count > second && count < highest) {
    second = count;
    // ans=ch
  }
}

// console.log(highest);
// console.log(second);

for (let ch of string) {
  // console.log(ch)

  let count = 0;
  for (let ch2 of string) {
    if (ch == ch2) {
      count++;
    }
  }
  if (count == second) {
    ans += ch;
  }
}

alert(`Second Highest : ${second} of ${ans.at(-1)}`)

// console.log(ans.at(-1));
