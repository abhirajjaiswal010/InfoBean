
// ====================================================
// 04. JAVASCRIPT ARRAY METHODS
// ====================================================

// CONCEPT:
// Array methods help us manipulate, search,
// transform and process collections of data.
//
// Syntax:
// array.methodName(arguments);
//
// IMPORTANT:
// Some methods modify the original array,
// while others return a new array.


// ====================================================
// 1. push()
// ====================================================
// Adds one or more elements at the END.
// Modifies the original array.

let numbers = [10, 20, 30];

numbers.push(40);

console.log(numbers); // [10, 20, 30, 40]


// ====================================================
// 2. pop()
// ====================================================
// Removes the LAST element.
// Returns the removed element.

let values = [10, 20, 30];

let removed = values.pop();

console.log(values);  // [10, 20]
console.log(removed); // 30


// ====================================================
// 3. unshift()
// ====================================================
// Adds elements at the BEGINNING.

let items = [20, 30];

items.unshift(10);

console.log(items); // [10, 20, 30]


// ====================================================
// 4. shift()
// ====================================================
// Removes the FIRST element.
// Returns the removed element.

let queue = [10, 20, 30];

let firstItem = queue.shift();

console.log(queue);     // [20, 30]
console.log(firstItem); // 10


// ====================================================
// 5. includes()
// ====================================================
// Checks whether an element exists.
// Returns true or false.

let fruits = ["apple", "mango", "banana"];

console.log(fruits.includes("mango")); // true
console.log(fruits.includes("grapes")); // false


// ====================================================
// 6. indexOf()
// ====================================================
// Returns the first matching element index.
// Returns -1 if not found.

let scores = [10, 20, 30, 20];

console.log(scores.indexOf(20)); // 1
console.log(scores.indexOf(50)); // -1


// ====================================================
// 7. lastIndexOf()
// ====================================================
// Returns the last matching element index.

console.log(scores.lastIndexOf(20)); // 3


// ====================================================
// 8. slice()
// ====================================================
// Extracts a portion of an array.
// Does NOT modify the original array.
// Ending index is excluded.

let data = [10, 20, 30, 40, 50];

console.log(data.slice(1, 4)); // [20, 30, 40]
console.log(data);             // Original unchanged


// ====================================================
// 9. splice()
// ====================================================
// Adds, removes or replaces elements.
// Modifies the original array.
//
// Syntax:
// array.splice(start, deleteCount, item1, item2);

let colors = ["red", "blue", "green"];

colors.splice(1, 1, "yellow");

console.log(colors); // ["red", "yellow", "green"]

//* Properties of Splice()




// ====================================================
// 10. concat()
// ====================================================
// Combines two or more arrays.
// Returns a new array.

let a = [1, 2];
let b = [3, 4];

let combined = a.concat(b);

console.log(combined); // [1, 2, 3, 4]
console.log(a);        // [1, 2]


// ====================================================
// 11. join()
// ====================================================
// Converts an array into a string.

let names = ["Abhi", "Raj", "Kumar"];

console.log(names.join(" "));
// Abhi Raj Kumar


// ====================================================
// 12. reverse()
// ====================================================
// Reverses the original array.
// Modifies the original array.

let sequence = [1, 2, 3, 4];

sequence.reverse();

console.log(sequence); // [4, 3, 2, 1]


// ====================================================
// 13. sort()
// ====================================================
// Sorts array elements.
// Modifies the original array.
//
// Default sorting converts values to strings.

let numbersToSort = [100, 5, 25, 10];

numbersToSort.sort();

console.log(numbersToSort);
// [10, 100, 25, 5]

// Correct numeric ascending sort:
numbersToSort.sort((a, b) => a - b);

console.log(numbersToSort);
// [5, 10, 25, 100]

// Numeric descending sort:
numbersToSort.sort((a, b) => b - a);

console.log(numbersToSort);
// [100, 25, 10, 5]


// ====================================================
// 14. forEach()
// ====================================================
// Executes a callback for each array element.
// Returns undefined.
// Does not create a new array.

let marks = [80, 90, 70];

marks.forEach((mark) => {
    console.log(mark);
});


// ====================================================
// 15. map()
// ====================================================
// Transforms each element.
// Returns a NEW array.

let prices = [100, 200, 300];

let updatedPrices = prices.map((price) => {
    return price * 2;
});

console.log(updatedPrices); // [200, 400]
console.log(prices);        // [100, 200, 300]


// ====================================================
// 16. filter()
// ====================================================
// Selects elements based on a condition.
// Returns a NEW array.

let ages = [12, 18, 25, 15, 30];

let adults = ages.filter((age) => {
    return age >= 18;
});

console.log(adults); // [18, 25, 30]


// ====================================================
// 17. find()
// ====================================================
// Returns the FIRST element satisfying a condition.
// Returns undefined if no match exists.

let products = [10, 25, 40, 50];

let result = products.find((price) => {
    return price > 30;
});

console.log(result); // 40


// ====================================================
// 18. findIndex()
// ====================================================
// Returns the index of the FIRST matching element.
// Returns -1 if no match exists.

let position = products.findIndex((price) => {
    return price > 30;
});

console.log(position); // 2


// ====================================================
// 19. some()
// ====================================================
// Checks whether AT LEAST ONE element passes.
// Returns true or false.

let marksList = [30, 45, 80, 20];

let hasPassed = marksList.some((mark) => {
    return mark >= 40;
});

console.log(hasPassed); // true


// ====================================================
// 20. every()
// ====================================================
// Checks whether ALL elements pass.
// Returns true or false.

let allPassed = marksList.every((mark) => {
    return mark >= 40;
});

console.log(allPassed); // false


// ====================================================
// 21. reduce()
// ====================================================
// Reduces an array to a single accumulated value.
//
// Syntax:
// array.reduce((accumulator, currentValue) => {
//     return updatedAccumulator;
// }, initialValue);

let expenses = [100, 200, 300];

let total = expenses.reduce((sum, expense) => {
    return sum + expense;
}, 0);

console.log(total); // 600


// ====================================================
// 22. flat()
// ====================================================
// Flattens nested arrays.

let nested = [1, 2, [3, 4], [5, 6]];

console.log(nested.flat());
// [1, 2, 3, 4, 5, 6]


// ====================================================
// 23. flatMap()
// ====================================================
// Performs map() followed by flat(1).

let valuesList = [1, 2, 3];

let doubled = valuesList.flatMap((num) => {
    return [num, num * 2];
});

console.log(doubled);
// [1, 2, 2, 4, 3, 6]


// ====================================================
// 24. at()
// ====================================================
// Gets an element using positive or negative index.

let letters = ["A", "B", "C", "D"];

console.log(letters.at(0));  // A
console.log(letters.at(-1)); // D


// ====================================================
// 25. Array.isArray()
// ====================================================
// Checks whether a value is an array.

console.log(Array.isArray([1, 2, 3])); // true
console.log(Array.isArray("Hello"));  // false


// ====================================================
// 26. Array.from()
// ====================================================
// Creates a new array from an iterable
// or array-like object.

console.log(Array.from("HELLO"));
// ["H", "E", "L", "L", "O"]


// ====================================================
// 27. Array.of()
// ====================================================
// Creates an array from the given arguments.

console.log(Array.of(5));
// [5]

console.log(Array.of(1, 2, 3));
// [1, 2, 3]


// ====================================================
// PRACTICAL PROJECT EXAMPLE
// ====================================================

// E-commerce product filtering and total calculation.

let productPrices = [500, 1200, 800, 2000, 300];

let filteredProducts = productPrices.filter((price) => {
    return price >= 500;
});

let finalTotal = filteredProducts.reduce((total, price) => {
    return total + price;
}, 0);

console.log(filteredProducts);
// [500, 1200, 800, 2000]

console.log(finalTotal);
// 4500


// ====================================================
// IMPORTANT INTERVIEW DIFFERENCES
// ====================================================

/*
1. map() vs forEach()
   map() returns a new array.
   forEach() returns undefined.

2. filter() vs find()
   filter() returns all matching elements.
   find() returns the first matching element.

3. some() vs every()
   some() checks at least one element.
   every() checks all elements.

4. slice() vs splice()
   slice() does not modify the original array.
   splice() modifies the original array.

5. sort()
   Default sort is lexicographical.
   Use (a, b) => a - b for numeric ascending sort.

6. reduce()
   Combines array elements into one result.

7. push() vs unshift()
   push() adds at the end.
   unshift() adds at the beginning.

8. pop() vs shift()
   pop() removes from the end.
   shift() removes from the beginning.
*/

// ====================================================
// END OF ARRAY METHODS
// ====================================================
