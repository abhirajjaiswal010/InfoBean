/*
==================================================
               JAVASCRIPT STRING
==================================================

 ? Definition:
String is a primitive data type used to
represent text.

A JavaScript string is a sequence of UTF-16
code units.

==================================================
1. CREATING STRINGS
==================================================
*/

let a = "Hello";
let b = "JavaScript";
let c = `Welcome`;

console.log(a);
console.log(b);
console.log(c);

console.log(typeof a);

/*
Output:
Hello
JavaScript
Welcome
string
*/

/*
==================================================
2. STRING IMMUTABILITY
==================================================
*/

let str = "hello";

str[0] = "H";

console.log(str);

let upper = str.toUpperCase();

console.log(upper);
console.log(str);

/*
Output:
hello
HELLO
hello

Reason:
Strings are immutable.
String methods return new strings.
*/

/*
==================================================
3. TEMPLATE LITERALS
==================================================
*/

let name = "Abhiraj";
let age = 21;

console.log(`My name is ${name}`);
console.log(`My age is ${age}`);
console.log(`Next year I will be ${age + 1}`);

/*
Output:
My name is Abhiraj
My age is 21
Next year I will be 22
*/

/*
==================================================
4. MULTI-LINE STRINGS
==================================================
*/

let message = `Hello,
Welcome to JavaScript.
Keep learning and practising.`;

console.log(message);

/*
Output:
Hello,
Welcome to JavaScript.
Keep learning and practising.
*/

/*
==================================================
5. AUTObOXING (WRAPPER OBJECT)
==================================================
*/

let text = "hello";

console.log(text.toUpperCase());
console.log(typeof text);


let obj = new String("hello");

console.log(typeof obj);

/*
Output:
HELLO
string
object

Reason:
JavaScript temporarily wraps a primitive
to access its methods.
*/

/*
==================================================
6. STRING LENGTH
==================================================
*/

let word = "JavaScript";

console.log(word.length);

/*
Output:
10
*/

/*
==================================================
7. UPPERCASE AND LOWERCASE
==================================================
*/

let language = "JavaScript";

console.log(language.toUpperCase());
console.log(language.toLowerCase());

/*
Output:
JAVASCRIPT
javascript
*/

/*
==================================================
8. CHARACTER ACCESS
==================================================
*/

{let value = "HELLO";

console.log(value.charAt(0));
console.log(value[1]);
console.log(value.at(-2));}

/*
Output:
H
E
O
*/

/*
==================================================
9. INCLUDES AND INDEXOF
==================================================
*/

let sentence = "Hello JavaScript";

console.log(sentence.includes("Java"));
console.log(sentence.indexOf("Script"));
console.log(sentence.indexOf("Python"));

/*
Output:
true
10
-1
*/

/*
==================================================
10. SLICE
==================================================
*/

let str2 = "JavaScript";

console.log(str2.slice(0, 4));
console.log(str2.slice(4));
console.log(str2.slice(-6));

/*
Output:
Java
Script
Script
*/

/*
==================================================
11. REPLACE
==================================================
*/

let greeting = "Hello World";

console.log(greeting.replace("World", "JavaScript"));

/*
Output:
Hello JavaScript
*/

/*
==================================================
12. TRIM
==================================================
*/

let username = "   Abhiraj   ";

console.log(username);
console.log(username.trim());

/*
Output:
   Abhiraj
Abhiraj
*/

/*
==================================================
13. SPLIT
==================================================
*/

let fruits = "Apple Mango Banana";

console.log(fruits.split(" "));

/*
Output:
[ 'Apple', 'Mango', 'Banana' ]
*/

/*
==================================================
14. CONCAT
==================================================
*/

let first = "Hello";
let second = " World";

console.log(first.concat(second));

/*
Output:
Hello World
*/

/*
==================================================
15. STRING COMPARISON
==================================================
*/

console.log("apple" === "apple");
console.log("apple" === "Apple");

/*
Output:
true
false

Reason:
String comparison is case-sensitive.
*/

/*
==================================================
16. UTF-16 CODE UNITS
==================================================
*/

let emoji = "😀";

console.log(emoji.length);
console.log(emoji.charAt(0));
console.log(emoji.codePointAt(0));

/*
Output:
2
A UTF-16 surrogate code unit
128512

Reason:
Some Unicode characters require
two UTF-16 code units.
*/

/*
==================================================
String concatenation quirks
==================================================
*/

console.log("5" + 2);
console.log("5" - 2);
console.log("5" * 2);
console.log("5" / 2);


/*
==================================================
string + Number
Why? JavaScript evaluates expressions from left to right.
==================================================
*/

{console.log(1 + "2" + 3);
console.log(1 + 2 + "3");
console.log("1" + 2 + 3);
}

/*
==================================================
empty strin quirky
why ? An empty string is falsy, but a string containing a space is truthy.
==================================================
*/

{console.log("" == 0); //true
console.log("" === 0); //false
console.log(Boolean("")); //false
console.log(Boolean(" ")); //true 
}


/*
==================================================
empty strin quirky
why ? An empty string is falsy, but a string containing a space is truthy.
==================================================
*/


{console.log("apple" > "banana");//false
console.log("A" < "a"); //true
console.log("10" > "2"); //false
console.log("20" > "100");//true
}

   {console.log("5" + +"5");
   console.log(+"");
   console.log(+"hello");
   console.log("hello" - "world");
   console.log("10" + null);}