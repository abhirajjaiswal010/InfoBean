
/*
====================================================
              SWITCH CASE IN JAVASCRIPT
====================================================

 ? 1. DEFINITION
----------------------------------------------------
The switch statement is a conditional statement used
to execute one block of code from multiple alternatives.

It compares an expression with different case values.
When a matching case is found, its block executes.


 ? 2. SYNTAX
----------------------------------------------------

switch (expression) {

    case value1:
        // Code
        break;

    case value2:
        // Code
        break;

    default:
        // Code when no case matches
}


?  3. PROPERTIES / FEATURES
----------------------------------------------------

1. switch evaluates an expression only once.

2. case specifies a value to compare against
   the switch expression.

3. break terminates the switch block and prevents
   execution from falling into the next case.

4. default executes when no case matches.

5. default is optional.

6. break is optional, but generally recommended.

7. Multiple cases can share the same code block.

8. Switch uses STRICT EQUALITY (===) for comparison.

9. Case values must be unique for predictable logic.

10. The order of cases does not have to be sequential.


4. BASIC EXAMPLE
----------------------------------------------------
*/

let day = 3;

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    default:
        console.log("Invalid Day");
}


/*
OUTPUT:
Wednesday


5. IMPORTANCE OF BREAK
----------------------------------------------------
Without break, JavaScript executes the following
case blocks until it encounters a break or reaches
the end of the switch statement.

& This behaviour is called FALL-THROUGH.
*/

let number = 1;

switch (number) {

    case 1:
        console.log("One");

    case 2:
        console.log("Two");

    case 3:
        console.log("Three");
        break;

    default:
        console.log("Invalid");
}

/*
OUTPUT:
One
Two
Three


6. MULTIPLE CASES WITH SAME BLOCK
----------------------------------------------------
Multiple cases can execute the same code.
*/

let vowel = "a";

switch (vowel) {

    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        console.log("Vowel");
        break;

    default:
        console.log("Consonant");
}


/*
7. DEFAULT CASE
----------------------------------------------------
Default executes when no matching case is found.
It can appear anywhere inside the switch.
*/

let choice = 10;

switch (choice) {

    case 1:
        console.log("Add");
        break;

    default:
        console.log("Invalid Choice");
        break;

    case 2:
        console.log("Subtract");
        break;
}


/*
8. STRICT COMPARISON (===)
----------------------------------------------------
Switch does not perform type conversion.

Example:
*/

let value = "10";

switch (value) {

    case 10:
        console.log("Number");
        break;

    case "10":
        console.log("String");
        break;

    default:
        console.log("No Match");
}

/*
OUTPUT:
String


9. SWITCH WITH EXPRESSIONS
----------------------------------------------------
Switch expression can contain an expression.
*/

let a = 20;
let b = 10;
let operator = "+";

switch (operator) {

    case "+":
        console.log(a + b);
        break;

    case "-":
        console.log(a - b);
        break;

    case "*":
        console.log(a * b);
        break;

    case "/":
        console.log(a / b);
        break;

    default:
        console.log("Invalid Operator");
}


/*
10. IMPORTANT RULES TO REMEMBER
----------------------------------------------------

1. switch accepts an expression.
2. case accepts constant values.
3. Strict equality (===) is used.
4. break prevents fall-through.
5. default is optional.
6. Multiple cases can share one block.
7. Duplicate case values are allowed syntactically,
   but the first matching case wins.
8. switch can be nested inside another switch.
9. Statements inside a case can be multiple lines.
10. return can be used instead of break inside a
    function when you want to exit the function.


====================================================
                 END OF NOTES
====================================================
*/
