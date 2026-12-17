/*
===============================================
6. MOVIE THEATRE TICKET PRICE CALCULATOR
===============================================

Question:
A movie theatre calculates ticket prices based on age,
show time, and day type.

The system should take age, show time (morning/evening),
and day type (weekday/weekend) as input.

If the age is less than 18, then check the show time.
If the show time is morning, ticket price is 100;
otherwise, ticket price is 150.

If the age is 18 or above, then check the show time.
If the show time is evening, then check the day type.
If it is weekend, ticket price is 300; otherwise, 250.

If the show time is not evening, ticket price is 200.

Display the ticket price.

Input:
Age = 25
Show Time = evening
Day = weekend

Output:
Ticket Price = 300

NOTE: Complete the assignment using Nested if-else
statements only.
====================================================
*/

let age = Number(prompt("Enter Age : "));
let show_time = prompt("Enter Time (Morning or Evening )").toLowerCase();
let day_type = prompt("Enter Day (Weekday/Weekend)").toLowerCase();
let price = null;

if (age < 18) {
  if (show_time == "morning") {
    price = 100;
  } else {
    price = 150;
  }
} else {
  if (show_time == "evening") {
    if (day_type == "weekend") {
      price = 300;
    } else {
      price = 250;
    }
  } else {
    price = 200;
  }
}

alert(`Ticket Price ${[price]}`);
