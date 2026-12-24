/*
================================================================================
QUESTION 07: ENTERPRISE PASSWORD PATTERN STRENGTH ANALYZER
================================================================================

PROBLEM STATEMENT:
A cybersecurity company wants to validate advanced passwords using
multiple security conditions.

Write a JavaScript program that checks whether a given password
satisfies all the required security conditions.

PASSWORD VALIDATION CONDITIONS:

1. Minimum 10 characters.
2. Must contain at least one uppercase letter (A-Z).
3. Must contain at least one lowercase letter (a-z).
4. Must contain at least one digit (0-9).
5. Must contain at least one special character.
6. Must not contain consecutive repeating characters.
7. Spaces are not allowed.

OUTPUT CONDITIONS:
1. If all conditions are satisfied, print "Strong Password".
2. Otherwise, print "Weak Password".

TEST CASE 1:

INPUT:
    Pyth@n1234

OUTPUT:
    Strong Password

TEST CASE 2:

INPUT:
    Paaass@12

OUTPUT:
    Weak Password

EXPLANATION:
    The second password contains consecutive repeating characters
    and does not satisfy the minimum length requirement.

================================================================================
*/