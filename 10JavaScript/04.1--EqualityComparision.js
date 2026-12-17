/* //? 1. What is Equality Comparison?

Definition: Equality comparison is the process of comparing two values to determine whether they are equal or different.

JavaScript provides four main equality operators: */

//? 2. Loose Equality (==)
// Loose equality compares two values after performing type conversion when necessary.

{console.log(10 == "10");   // true
console.log(5 == "5");     // true
console.log(true == 1);    // true
console.log(false == 0);   // true
console.log(null==undefined);

}

//? 3. Strict Equality (===)
// Strict equality compares both value and data type.

// It does not perform type coercion.
{console.log(10 === 10);    // true
console.log(10 === "10");  // false
console.log(true === 1);   // false
console.log(false === 0);  // false
}
//TODO -- number vs string 

{console.log(10 === "10");       // false
// Why: Number and String are different types.

console.log(0 === "0");         // false
// Why: Number vs String.

console.log(-5 === "-5");       // false
// Why: Number vs String.

console.log(100 === "100");     // false
// Why: No automatic type conversion in ===.

console.log(10.0 === 10);       // true
// Why: Both are numbers. 10.0 is represented as 10.
}

// TODO -- boolean  vs Number 

{
    console.log(true === 1);        // false
// Why: Boolean vs Number.

console.log(false === 0);      // false
// Why: Boolean vs Number.

console.log(true === 0);       // false
// Why: Different types and values.

console.log(false === 1);      // false
// Why: Different types and values.

console.log(true === true);    // true
// Why: Same type and same value.

console.log(false === false);  // true
// Why: Same type and same value.
}

// TODO -- null vs undefined

{
    console.log(null === undefined); // false
// Why: null and undefined are different types.

console.log(null === null);      // true
// Why: Same type and value.

console.log(undefined === undefined); // true
// Why: Same type and value.

console.log(null === 0);         // false
// Why: Object-like null vs Number.

console.log(undefined === 0);    // false
// Why: Undefined vs Number.

console.log(null === false);     // false
// Why: Different types.
}


//  ? Inequality Operators (!= and !==)
// These are the opposite of equality operators.

// Loose Inequality (!=)
{console.log(10 != "10");  // false
console.log(10 != 5);     // true
console.log(true != 1);   // false
}


// Strict Inequality (!==)
{console.log(10 !== "10"); // true
console.log(10 !== 10);   // false
console.log(true !== 1);  // true
}