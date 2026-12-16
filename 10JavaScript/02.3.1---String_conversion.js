let num = 100;

let result = String(num);

console.log(result);        // "100"
console.log(typeof result); // "string"

/* Three ways to convert into String
Method 1: String() */

console.log(String(100));       // "100"
console.log(String(true));      // "true"
console.log(String(null));      // "null"
console.log(String(undefined)); // "undefined"


/* Method 2: toString()
Converts a value into its string representation. */

{let num = 100;
let bool = true;

console.log(num.toString());  // "100"
console.log(bool.toString()); // "true"
}

{console.log(String(null));      // "null"
console.log(String(undefined)); // "undefined"

// console.log(null.toString());      // TypeError
// console.log(undefined.toString()); // TypeError
}

/*Method 3: Concatenation (+)
When one operand is a string, + can perform string concatenation. */

{console.log(100 + "");     // "100"
console.log(true + "");    // "true"
console.log(null + "");    // "null"
console.log(undefined + ""); // "undefined"
}