/* 6. Find Occurrence of a Word in a String

Product Review Analysis System

An e-commerce company wants to analyze customer reviews.

The company wants a Python program to count how many times a particular word appears in a review.

Input Sentence:

```
iphone is good and iphone battery is strong
```

Word:

```
iphone
```

Output:

```
2
```

--- */

let string = prompt("Enter Sentence :");

let word = prompt("Enter word : ");
let words = string.split(" ");
let count = 0;

for (let i = 1; i < words.length; i++) {
  let w = words[i - 1];

  if (w == word) {
    count++;
  }
}

alert(`Occurrence of word ${word} is ${count}`)
