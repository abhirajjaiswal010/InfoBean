/* 2. Reverse Sentence + Reverse Each Word

Secret Military Communication Decoder
A defense organization stores highly confidential messages in encrypted form.
To decode the message:

1. Reverse the entire sentence.
2. Reverse every individual word.
3. Store the final result back into the original string variable.

You must use the split() method.
Input:

```
Python is powerful
```

Output:

```
lufrewop si nohtyP
``` */

let string = "Python is powerful";
let words = string.split(" ");
let result = "";
// console.log(result);

for (let i = words.length - 1; i >= 0; i--) {
  // console.log(words[i]);
  let word = words[i];

  for (let j = word.length - 1; j >= 0; j--) {
    result += word.charAt(j);
  }

  if (i != 0) {
    result += " ";
  }
}

console.log(result);
