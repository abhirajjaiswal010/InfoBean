
// ====================================================
// 03. JAVASCRIPT STRING METHODS
// ====================================================

// CONCEPT:
// String methods help us manipulate and process text.
//
// Syntax:
// string.methodName(arguments);
//
// IMPORTANT:
// Strings are immutable.
// Methods return new strings instead of modifying
// the original string.


// ====================================================
// 1. length
// ====================================================
// Returns the number of characters.
// Note: length is a property, not a method.

let text = "JavaScript";

console.log(text.length); // 10


// ====================================================
// 2. toUpperCase()
// ====================================================
// Converts all characters into uppercase.

let name = "abhiraj";

console.log(name.toUpperCase()); // ABHIRAJ


// ====================================================
// 3. toLowerCase()
// ====================================================
// Converts all characters into lowercase.

let language = "JAVASCRIPT";

console.log(language.toLowerCase()); // javascript


// ====================================================
// 4. trim()
// ====================================================
// Removes whitespace from both ends.

let username = "   Abhiraj   ";

console.log(username.trim()); // "Abhiraj"


// ====================================================
// 5. trimStart()
// ====================================================
// Removes whitespace from the beginning.

let first = "   Hello";

console.log(first.trimStart()); // "Hello"


// ====================================================
// 6. trimEnd()
// ====================================================
// Removes whitespace from the end.

let last = "Hello   ";

console.log(last.trimEnd()); // "Hello"


// ====================================================
// 7. includes()
// ====================================================
// Checks whether a string contains specific text.
// Returns true or false.

let sentence = "I love JavaScript";

console.log(sentence.includes("JavaScript")); // true
console.log(sentence.includes("Python"));     // false


// ====================================================
// 8. startsWith()
// ====================================================
// Checks whether a string starts with given text.

let file = "profile.png";

console.log(file.startsWith("profile")); // true
console.log(file.startsWith("image"));   // false


// ====================================================
// 9. endsWith()
// ====================================================
// Checks whether a string ends with given text.

console.log(file.endsWith(".png")); // true
console.log(file.endsWith(".pdf")); // false


// ====================================================
// 10. indexOf()
// ====================================================
// Returns the first index of the given text.
// Returns -1 if not found.

let message = "Hello JavaScript";

console.log(message.indexOf("Java")); // 6
console.log(message.indexOf("Python")); // -1


// ====================================================
// 11. lastIndexOf()
// ====================================================
// Returns the last occurrence's index.

let word = "banana";

console.log(word.lastIndexOf("a")); // 5


// ====================================================
// 12. slice()
// ====================================================
// Extracts a portion of a string.
// Does not include the ending index.
// Supports negative indexes.

let course = "JavaScript";

console.log(course.slice(0, 4));  // Java
console.log(course.slice(4));     // Script
console.log(course.slice(-6));    // Script


// ====================================================
// 13. substring()
// ====================================================
// Extracts characters between two indexes.
// Does not support negative indexes in the same
// way as slice(); negative values become 0.

let tech = "JavaScript";

console.log(tech.substring(0, 4)); // Java
console.log(tech.substring(4));    // Script


// ====================================================
// 14. replace()
// ====================================================
// Replaces the first matching occurrence.

let greeting = "Hello World";

console.log(greeting.replace("World", "Buddy"));
// Hello Buddy


// ====================================================
// 15. replaceAll()
// ====================================================
// Replaces all matching occurrences.

let fruits = "apple apple apple";

console.log(fruits.replaceAll("apple", "mango"));
// mango mango mango


// ====================================================
// 16. split()
// ====================================================
// Converts a string into an array.

let skills = "HTML,CSS,JavaScript";

console.log(skills.split(","));
// ["HTML", "CSS", "JavaScript"]


// ====================================================
// 17. charAt()
// ====================================================
// Returns the character at a given index.

let country = "INDIA";

console.log(country.charAt(0)); // I
console.log(country.charAt(3)); // I


// ====================================================
// 18. at()
// ====================================================
// Returns a character using positive or negative index.

console.log(country.at(0));  // I
console.log(country.at(-1)); // A


// ====================================================
// 19. concat()
// ====================================================
// Joins strings together.

let firstName = "Abhi";
let lastName = "Raj";

console.log(firstName.concat(" ", lastName));
// Abhi Raj


// ====================================================
// 20. repeat()
// ====================================================
// Repeats a string a specified number of times.

console.log("Hi ".repeat(3));
// Hi Hi Hi


// ====================================================
// 21. padStart()
// ====================================================
// Adds characters at the beginning until
// the specified total length is reached.

let number = "42";

console.log(number.padStart(5, "0"));
// 00042


// ====================================================
// 22. padEnd()
// ====================================================
// Adds characters at the end until
// the specified total length is reached.

console.log(number.padEnd(5, "0"));
// 42000


// ====================================================
// PRACTICAL PROJECT EXAMPLE
// ====================================================

// User input normalization.

let input = "   ABHIRAJ   ";

let normalizedUsername = input.trim().toLowerCase();

console.log(normalizedUsername);
// abhiraj


// ====================================================
// IMPORTANT INTERVIEW DIFFERENCES
// ====================================================

/*
1. slice() vs substring()
   slice() supports negative indexes.
   substring() treats negative indexes as 0.

2. indexOf() vs includes()
   indexOf() returns an index or -1.
   includes() returns true or false.

3. replace() vs replaceAll()
   replace() replaces the first matching string.
   replaceAll() replaces all matching strings.

4. trim() vs trimStart() vs trimEnd()
   trim() removes whitespace from both ends.
   trimStart() removes whitespace from the beginning.
   trimEnd() removes whitespace from the end.

5. Strings are immutable.
   Original strings remain unchanged.
*/

// ====================================================
// END OF STRING METHODS
// ====================================================
