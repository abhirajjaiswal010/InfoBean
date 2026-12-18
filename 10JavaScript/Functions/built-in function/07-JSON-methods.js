
// ====================================================
// 07. JAVASCRIPT JSON METHODS
// ====================================================

/*
CONCEPT:

JSON = JavaScript Object Notation.

JSON is a text-based format used to exchange
data between different applications.

MAIN USES:
1. Sending data through APIs.
2. Receiving backend responses.
3. Storing application data.
4. Communicating between services.

TWO MAIN METHODS:

1. JSON.stringify()
   JavaScript Value -> JSON String

2. JSON.parse()
   JSON String -> JavaScript Value
*/


// ====================================================
// 1. JSON.stringify()
// ====================================================

/*
CONCEPT:

Converts a JavaScript value into a JSON string.

Syntax:
JSON.stringify(value);

*/

let user = {
    name: "Abhiraj",
    age: 21,
    role: "Developer"
};

let jsonData = JSON.stringify(user);

console.log(jsonData);

// Output:
// {"name":"Abhiraj","age":21,"role":"Developer"}

console.log(typeof jsonData);
// string


// ====================================================
// 2. JSON.parse()
// ====================================================

/*
CONCEPT:

Converts a valid JSON string into a
JavaScript value.

Syntax:
JSON.parse(jsonString);

*/

let jsonString = '{"name":"Abhiraj","age":21}';

let parsedData = JSON.parse(jsonString);

console.log(parsedData);

// Output:
// { name: "Abhiraj", age: 21 }

console.log(typeof parsedData);
// object

console.log(parsedData.name);
// Abhiraj


// ====================================================
// 3. JSON.stringify() WITH ARRAYS
// ====================================================

/*
CONCEPT:

JSON.stringify() also converts arrays into JSON.
*/

let skills = ["JavaScript", "Python", "Java"];

let skillsJSON = JSON.stringify(skills);

console.log(skillsJSON);

// Output:
// ["JavaScript","Python","Java"]


// ====================================================
// 4. JSON.parse() WITH ARRAYS
// ====================================================

let skillsString = '["JavaScript","Python","Java"]';

let skillsArray = JSON.parse(skillsString);

console.log(skillsArray);

// Output:
// ["JavaScript", "Python", "Java"]

console.log(Array.isArray(skillsArray));
// true


// ====================================================
// 5. JSON.stringify() WITH INDENTATION
// ====================================================

/*
CONCEPT:

The third argument controls indentation
for readable JSON output.

Syntax:
JSON.stringify(value, replacer, space);
*/

let employee = {
    name: "Rahul",
    salary: 50000,
    department: "IT"
};

let formattedJSON = JSON.stringify(
    employee,
    null,
    4
);

console.log(formattedJSON);

// Output:
// {
//     "name": "Rahul",
//     "salary": 50000,
//     "department": "IT"
// }


// ====================================================
// 6. JSON.stringify() WITH REPLACER
// ====================================================

/*
CONCEPT:

Replacer controls which properties are included
in the resulting JSON string.
*/

let student = {
    name: "Abhiraj",
    age: 21,
    city: "Indore"
};

let selectedJSON = JSON.stringify(
    student,
    ["name", "city"]
);

console.log(selectedJSON);

// Output:
// {"name":"Abhiraj","city":"Indore"}


// ====================================================
// 7. JSON.parse() WITH REVIVER
// ====================================================

/*
CONCEPT:

Reviver allows us to transform values
while parsing JSON.
*/

let data = '{"name":"Abhiraj","age":21}';

let result = JSON.parse(data, (key, value) => {

    if (key === "age") {
        return value + 1;
    }

    return value;
});

console.log(result);

// Output:
// { name: "Abhiraj", age: 22 }


// ====================================================
// 8. IMPORTANT JSON CONVERSION RULES
// ====================================================

/*
JSON.stringify() special cases:

1. undefined object properties are omitted.
2. undefined array elements become null.
3. Functions and Symbols are omitted from objects.
4. NaN and Infinity become null.
5. BigInt throws a TypeError by default.

*/

let example = {
    name: "Abhiraj",
    age: undefined,
    score: NaN,
    city: null
};

console.log(JSON.stringify(example));

// Output:
// {"name":"Abhiraj","score":null,"city":null}


let exampleArray = [10, undefined, 30];

console.log(JSON.stringify(exampleArray));

// Output:
// [10,null,30]


// ====================================================
// 9. PRACTICAL PROJECT EXAMPLE
// ====================================================

/*
SCENARIO:

A frontend application sends user data
to a backend API.

The object can be serialized into JSON
for transmission.
*/

let apiUser = {
    id: 101,
    name: "Abhiraj",
    role: "Developer"
};

// Convert object to JSON string.
let requestBody = JSON.stringify(apiUser);

console.log(requestBody);

// Backend response example.
let responseBody = '{"success":true,"message":"User created"}';

// Convert response JSON into JavaScript object.
let apiResponse = JSON.parse(responseBody);

console.log(apiResponse.success);
// true

console.log(apiResponse.message);
// User created


// ====================================================
// IMPORTANT INTERVIEW DIFFERENCES
// ====================================================

/*
1. JSON.stringify()
   Converts JavaScript values into JSON strings.

2. JSON.parse()
   Converts valid JSON strings into JavaScript values.

3. Serialization
   Object -> String

4. Deserialization
   String -> Object

5. JSON is a text format, not a JavaScript object.

6. JSON does not support:
   - Functions
   - undefined as a JSON value
   - Symbol values
   - BigInt values by default

7. JSON.stringify() is not a universal deep-cloning
   solution because some values are lost or unsupported.

8. Never parse untrusted JSON without handling errors.
*/

// ====================================================
// 10. SAFE JSON PARSING
// ====================================================

/*
CONCEPT:

Invalid JSON causes JSON.parse() to throw
a SyntaxError.

Use try...catch to handle invalid input.
*/

let invalidJSON = '{"name": "Abhiraj"';

try {

    let parsed = JSON.parse(invalidJSON);

    console.log(parsed);

} catch (error) {

    console.log("Invalid JSON:", error.message);

}

// Output:
// Invalid JSON: ... (error message varies)


// ====================================================
// END OF JSON METHODS
// ====================================================
