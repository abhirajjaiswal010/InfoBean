/* 7. Remove Duplicate Words from a String

Voice Assistant Noise Correction System

A voice assistant records spoken commands from users.

Due to microphone disturbance and network lag, some words are repeated multiple times.

The company wants a Python program that removes duplicate words while maintaining the original order.

``
hello hello how are are you
```

Output:

```
hello how are you
```
 */

let string = "hello hello how are are you hi";
let words = string.split(" ");
let result = " ";

for (let i = 1; i < string.length; i++) {
  if (words[i - 1] != words[i]) {
    result += words[i - 1] + " ";
  }
}

console.log(result);
