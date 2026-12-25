
/*
================================================================================
                         JAVASCRIPT ARRAYS
================================================================================

? DEFINITION:
An array is a data structure used to store multiple values in a single variable.

? WHY ARRAYS?
1. Store multiple values together.
2. Access values using indexes.
3. Easily add, remove and modify elements.
4. Perform operations on collections of data.

! IMPORTANT:
- JavaScript arrays are zero-indexed.
- Arrays are dynamic in size.
- Arrays can store different data types.
- Arrays are objects in JavaScript.

================================================================================
                         1. ARRAY CREATION
================================================================================
*/

// * Method 1: Array Literal (Recommended)

let fruits = ["Apple", "Mango", "Banana", "Orange"];

console.log(fruits);

// * Method 2: Array Constructor

let numbers = new Array(10, 20, 30, 40);

console.log(numbers);

// * Empty Array

let emptyArray = [];

console.log(emptyArray);

// ! WARNING:
// new Array(5) creates an array with 5 empty slots,
// not an array containing the number 5.

let arr = new Array(5);

console.log(arr);
console.log(arr.length);


/*
================================================================================
                         2. ACCESSING ARRAY ELEMENTS
================================================================================
*/

let colors = ["Red", "Green", "Blue", "Black"];

// * Access using index

console.log(colors[0]); // Red
console.log(colors[1]); // Green
console.log(colors[2]); // Blue

// * Access last element

console.log(colors[colors.length - 1]); // Black

// ! Invalid index returns undefined

console.log(colors[10]); // undefined

// * Modify an element
0
colors[1] = "Yellow";

console.log(colors);

// * Add an element at a specific index

colors[4] = "White";

console.log(colors);


/*
================================================================================
                         3. ARRAY LENGTH
================================================================================
*/

let marks = [80, 90, 75, 85, 95];

// * length property

console.log(marks.length); // 5P

// * Last index

console.log(marks.length - 1); // 4

// * Change array length

marks.length = 3;

console.log(marks); // [80, 90, 75]

// ! Increasing length creates empty slots

marks.length = 5;

console.log(marks);


/*
================================================================================
                         4. ADDING ELEMENTS
================================================================================
*/

let students = ["Aman", "Rahul"];

// * push(): Adds element at the END

students.push("Abhi");

console.log(students);

// * Multiple elements

students.push("Rohan", "Karan");

console.log(students);

// * unshift(): Adds element at the BEGINNING

students.unshift("Ankit");

console.log(students);

// ! Return values:
// push() returns the new array length.
// unshift() returns the new array length.


/*
================================================================================
                         5. REMOVING ELEMENTS
================================================================================
*/

let names = ["Aman", "Rahul", "Rohan", "Karan"];

// * pop(): Removes last element

let removedLast = names.pop();

console.log(removedLast); // Karan
console.log(names);

// * shift(): Removes first element

let removedFirst = names.shift();

console.log(removedFirst); // Aman
console.log(names);

// ! Return values:
// pop() returns the removed element.
// shift() returns the removed element.


/*
================================================================================
                         6. SPLICE() METHOD
================================================================================

? DEFINITION:
splice() adds, removes or replaces elements in an existing array.

? SYNTAX:
array.splice(startIndex, deleteCount, item1, item2, ...)

! IMPORTANT:
splice() modifies the original array.
*/

// * Example 1: Remove elements

let nums = [10, 20, 30, 40, 50];

nums.splice(1, 2);

console.log(nums); // [10, 40, 50]

// * Example 2: Insert elements

let values = [10, 20, 40, 50];

values.splice(2, 0, 30);

console.log(values); // [10, 20, 30, 40, 50]

// * Example 3: Replace elements

let data = [10, 20, 30, 40];

data.splice(1, 1, 99);

console.log(data); // [10, 99, 30, 40]

// * Example 4: Negative index

let numbers2 = [10, 20, 30, 40];

numbers2.splice(-1, 1);

console.log(numbers2); // [10, 20, 30]


/*
================================================================================
                         7. SLICE() METHOD
================================================================================

? DEFINITION:
slice() extracts a portion of an array and returns a new array.

? SYNTAX:
array.slice(startIndex, endIndex)

! IMPORTANT:
- End index is excluded.
- Original array remains unchanged.
- Negative indexes are supported.
*/

let subjects = ["Java", "Python", "JavaScript", "C++", "SQL"];

// * Extract elements

let result = subjects.slice(1, 4);

console.log(result);   // ["Python", "JavaScript", "C++"]
console.log(subjects); // Original unchanged

// * Copy complete array

let copiedSubjects = subjects.slice();

console.log(copiedSubjects);

// * Last two elements

console.log(subjects.slice(-2));


/*
================================================================================
                         8. SEARCHING IN ARRAYS
================================================================================
*/

let languages = ["Java", "Python", "JavaScript", "Python"];

// * indexOf(): Returns first matching index

console.log(languages.indexOf("Python")); // 1

// * lastIndexOf(): Returns last matching index

console.log(languages.lastIndexOf("Python")); // 3

// * includes(): Checks whether element exists

console.log(languages.includes("Java")); // true

console.log(languages.includes("C++")); // false

// ! If an element is not found, indexOf() returns -1.


/*
================================================================================
                         9. ARRAY CONVERSION
================================================================================
*/

let tech = ["HTML", "CSS", "JavaScript"];

// * join(): Converts array into a string

console.log(tech.join());     // HTML,CSS,JavaScript
console.log(tech.join(" "));  // HTML CSS JavaScript
console.log(tech.join("-"));  // HTML-CSS-JavaScript

// * toString(): Converts array into string

console.log(tech.toString());

// * Array.isArray(): Checks whether a value is an array

console.log(Array.isArray(tech)); // true

console.log(Array.isArray("Hello")); // false


/*
================================================================================
                         10. CONCAT() METHOD
================================================================================

? DEFINITION:
concat() combines two or more arrays and returns a new array.

! Original arrays remain unchanged.
*/

let frontend = ["HTML", "CSS"];
let backend = ["Node.js", "Express"];

let fullStack = frontend.concat(backend);

console.log(fullStack);

// * Combine multiple arrays

let combined = frontend.concat(backend, ["MongoDB", "MySQL"]);

console.log(combined);


/*
================================================================================
                         11. SORTING ARRAYS
================================================================================
*/

let cities = ["Delhi", "Mumbai", "Indore", "Bhopal"];

// * sort(): Sorts strings alphabetically

cities.sort();

console.log(cities);

// * reverse(): Reverses array order

cities.reverse();

console.log(cities);

// ! WARNING:
// Default numeric sorting converts elements into strings.

let marks2 = [100, 5, 25, 10];

marks2.sort();

console.log(marks2); // [10, 100, 25, 5]

// * Correct ascending numeric sorting

marks2.sort((a, b) => a - b);

console.log(marks2); // [5, 10, 25, 100]

// * Descending numeric sorting

marks2.sort((a, b) => b - a);

console.log(marks2); // [100, 25, 10, 5]


/*
================================================================================
                         12. ITERATION METHODS
================================================================================
*/

let scores = [70, 80, 90, 100];

// * for loop

for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
}

// * for...of loop

for (let score of scores) {
    console.log(score);
}

// * forEach(): Executes callback for each element

scores.forEach(function(value, index) {
    console.log(index, value);
});

// * forEach() using arrow function

scores.forEach((value, index) => {
    console.log(index, value);
});

// ! forEach() does not return a new transformed array.

// PRACTICE 






/*
================================================================================
                         13. MAP() METHOD
================================================================================

? DEFINITION:
map() creates a new array by transforming every element
of the original array.

? CALLBACK PARAMETERS:
1. currentValue
2. index
3. array

! Original array remains unchanged.
*/

let prices = [100, 200, 300, 400];

// * Double every value

let doubled = prices.map((value) => {
    return value * 2;
});

console.log(doubled);

// * Convert numbers into strings

let stringPrices = prices.map((value) => String(value));

console.log(stringPrices);


/*
================================================================================
                         14. FILTER() METHOD
================================================================================

? DEFINITION:
filter() creates a new array containing elements
that satisfy a given condition.

! Returns only elements for which callback returns true.
*/

let ages = [12, 18, 21, 15, 25, 30];

// * Find adults

let adults = ages.filter((age) => {
    return age >= 18;
});

console.log(adults); // [18, 21, 25, 30]

// * Find even numbers

let evenNumbers = [1, 2, 3, 4, 5, 6];

let even = evenNumbers.filter((num) => num % 2 === 0);

console.log(even);


/*
================================================================================
                         15. REDUCE() METHOD
================================================================================

? DEFINITION:
reduce() executes a callback for every element and reduces
the array into a single accumulated result.

? SYNTAX:
array.reduce((accumulator, currentValue) => {}, initialValue)

! IMPORTANT:
- Accumulator stores the accumulated result.
- CurrentValue represents the current element.
*/

let expenses = [100, 200, 300, 400];

// * Calculate total

let total = expenses.reduce((acc, current) => {
    return acc + current;
}, 0);

console.log(total); // 1000

// * Find maximum number

let maximum = expenses.reduce((acc, current) => {
    return current > acc ? current : acc;
}, expenses[0]);

console.log(maximum); // 400


/*
================================================================================
                         16. FIND() AND FINDINDEX()
================================================================================
*/

let employees = [25, 30, 35, 40];

// * find(): Returns first matching element

let found = employees.find((age) => age > 30);

console.log(found); // 35

// * findIndex(): Returns index of first matching element

let foundIndex = employees.findIndex((age) => age > 30);

console.log(foundIndex); // 2

// ! If no matching element is found:
// find() returns undefined.
// findIndex() returns -1.


/*
================================================================================
                         17. SOME() AND EVERY()
================================================================================
*/

let numbers3 = [2, 4, 6, 8, 10];

// * some(): At least one element satisfies condition

console.log(numbers3.some((num) => num > 5)); // true

// * every(): All elements satisfy condition

console.log(numbers3.every((num) => num % 2 === 0)); // true

console.log(numbers3.every((num) => num > 5)); // false


/*
================================================================================
                         18. FLAT() METHOD
================================================================================

? DEFINITION:
flat() creates a new array by flattening nested arrays.

*/

let nestedArray = [1, 2, [3, 4], [5, 6]];

console.log(nestedArray.flat()); //[ 1, 2, 3, 4, 5, 6 ]

// * Deep nested array

let deepArray = [1, [2, [3, [4]]]];

console.log(deepArray.flat(Infinity));


/*
================================================================================
                         19. FLATMAP() METHOD
================================================================================

? DEFINITION:
flatMap() first maps every element and then flattens
the resulting array by one level.
*/

let values2 = [1, 2, 3];

let flatResult = values2.flatMap((num) => [num, num * 2]);

console.log(flatResult); // [1, 2, 2, 4, 3, 6]


/*
================================================================================
                         20. FILL() AND COPYWITHIN()
================================================================================
*/

// * fill(): Fills array elements with a static value

let fillArray = [1, 2, 3, 4, 5];

fillArray.fill(0, 1, 4);

console.log(fillArray); // [1, 0, 0, 0, 5]

// * copyWithin(): Copies part of an array within itself

let copyArray = [1, 2, 3, 4, 5];

copyArray.copyWithin(0, 3);

console.log(copyArray); // [4, 5, 3, 4, 5]

// ! Both methods modify the original array.


/*
================================================================================
                         21. SPREAD OPERATOR (...)
================================================================================

? DEFINITION:
The spread operator (...) is used to expand or unpack elements of an iterable (such as an array or string) or properties of an object into individual elements or properties.

In simple words: Spread means breaking an array or object into individual values or properties.
*/

// * Copy array

let original = [10, 20, 30];

let copy = [...original];

console.log(copy);//[10,20,30]

// * Merge arrays

let first = [1, 2];
let second = [3, 4];

let merged = [...first, ...second];

console.log(merged);

// * Add elements

let updated = [0, ...original, 40];

console.log(updated);

// ! Spread creates a shallow copy, not a deep copy.


/*
================================================================================
                         22. DESTRUCTURING
================================================================================

? DEFINITION:
Destructuring is a JavaScript feature that allows us to extract values from arrays or properties from objects and store them in separate variables easily.

In simple words: Extracting data from arrays or objects into variables.
*/

let student = ["Abhiraj", 21, "CSE"];

// * Basic destructuring

let [studentName, age, branch] = student;

console.log(studentName);
console.log(age);
console.log(branch);

// * Skip elements

let [a,,c] = [10, 20, 30];

console.log(a, c);

// * Default values

let [x = 100, y = 200] = [50];

console.log(x, y); // 50, 200

// * Rest operator in destructuring

let [firstValue, ...remaining] = [10, 20, 30, 40];

console.log(firstValue);
console.log(remaining);


/*
================================================================================
                         23. MULTIDIMENSIONAL ARRAYS
================================================================================

? DEFINITION:
An array containing other arrays is called a nested or multidimensional array.
*/

let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// * Access elements

console.log(matrix[0][0]); // 1
console.log(matrix[1][2]); // 6
console.log(matrix[2][1]); // 8

// * Iterate nested arrays

for (let i = 0; i < matrix.length; i++) {

    for (let j = 0; j < matrix[i].length; j++) {

        console.log(matrix[i][j]);

    }

}


/*
================================================================================
                         24. ARRAY MUTABILITY
================================================================================

? DEFINITION:
An array is mutable, meaning its contents can be changed after creation.
*/

let mutableArray = [10, 20, 30];

mutableArray[0] = 99;

console.log(mutableArray);

// * const prevents reassignment, not modification.

const fixedArray = [1, 2, 3];

fixedArray.push(4); // Allowed

console.log(fixedArray);

// ! This will throw TypeError:
// fixedArray = [5, 6, 7];


/*
================================================================================
                         25. IMPORTANT MODERN METHODS
================================================================================
*/

// * at(): Access element using positive or negative index

let atArray = [10, 20, 30, 40];

console.log(atArray.at(0));  // 10
console.log(atArray.at(-1)); // 40

// * toReversed(): Returns reversed copy

let rev = [1, 2, 3];

console.log(rev.toReversed());

// * toSorted(): Returns sorted copy

let sortArray = [30, 10, 20];

console.log(sortArray.toSorted((a, b) => a - b));

// * toSpliced(): Returns modified copy

let spliceArray = [10, 20, 30];

console.log(spliceArray.toSpliced(1, 1, 99));

// * with(): Returns copy with element replaced

let withArray = [10, 20, 30];

console.log(withArray.with(1, 99));


/*
================================================================================
                         26. ARRAY VS OBJECT
================================================================================

? ARRAY:
- Stores ordered collections.
- Uses numeric indexes.
- Has a length property.

? OBJECT:
- Stores data in key-value pairs.
- Uses property names as keys.
- Useful for representing entities.
*/

let arrayExample = ["Abhi", 21, "CSE"];

let objectExample = {
    name: "Abhi",
    age: 21,
    branch: "CSE"
};

console.log(arrayExample[0]);
console.log(objectExample.name);


/*
================================================================================
                         27. IMPORTANT INTERVIEW POINTS
================================================================================

! 1. Arrays are objects in JavaScript.

! 2. Array indexing starts from zero.

! 3. Arrays are dynamically resizable.

! 4. Arrays can contain mixed data types.

! 5. push(), pop(), shift(), unshift() modify original arrays.

! 6. splice() modifies the original array.

! 7. slice() does not modify the original array.

! 8. map() returns a new transformed array.

! 9. filter() returns a new filtered array.

! 10. reduce() returns an accumulated result.

! 11. forEach() returns undefined.

! 12. sort() modifies the original array.

! 13. Spread creates a shallow copy.

! 14. const arrays can still be modified.

! 15. Array.isArray() checks whether a value is an array.


/*
================================================================================
                         28. PRACTICE QUESTIONS
================================================================================

TODO 1: Find the sum of all elements in an array.

TODO 2: Find the largest and smallest element.

TODO 3: Reverse an array without using reverse().

TODO 4: Remove duplicate elements from an array.

TODO 5: Find the second-largest element.

TODO 6: Count even and odd numbers.

TODO 7: Find the frequency of each element.

TODO 8: Merge two arrays and sort them.

TODO 9: Find common elements between two arrays.

TODO 10: Move all zeros to the end of an array.

TODO 11: Flatten a nested array.

TODO 12: Find missing numbers in an array.

TODO 13: Separate positive and negative numbers.

TODO 14: Rotate an array by K positions.

TODO 15: Find the maximum sum of a subarray.

================================================================================
                              END OF NOTES
================================================================================
*/
