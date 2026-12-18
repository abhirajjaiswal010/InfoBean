
/*
====================================================
08 - JAVASCRIPT DATE METHODS
====================================================

CONCEPT:
The Date object is used to work with date and time.

Date months are zero-indexed:
January = 0
February = 1
...
December = 11
*/


// 1. Get Current Date and Time

let currentDate = new Date();

console.log(currentDate);


// 2. Create a Specific Date

let birthDate = new Date(2005, 5, 15);

console.log(birthDate);

// Note: Month 5 means June.


// 3. Get Date Components

let date = new Date();

console.log(date.getFullYear()); // Year
console.log(date.getMonth());    // Month (0-11)
console.log(date.getDate());     // Day of month
console.log(date.getDay());      // Day of week (0-6)


// 4. Get Time Components

console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getMilliseconds());


// 5. Set Date Components

let meetingDate = new Date();

meetingDate.setFullYear(2027);
meetingDate.setMonth(6);
meetingDate.setDate(20);

console.log(meetingDate);


// 6. Convert Date into Timestamp

let timestamp = Date.now();

console.log(timestamp);


// 7. Get Timestamp from Date

let today = new Date();

console.log(today.getTime());


// 8. Convert Date into String

let eventDate = new Date();

console.log(eventDate.toString());
console.log(eventDate.toDateString());
console.log(eventDate.toTimeString());


// 9. Convert Date into ISO String

console.log(eventDate.toISOString());


// 10. Convert Date into Local Date String

console.log(eventDate.toLocaleDateString());


// 11. Convert Date into Local Time String

console.log(eventDate.toLocaleTimeString());


// 12. Convert Date into Local Date and Time

console.log(eventDate.toLocaleString());


// 13. Parse a Date String

let parsedDate = Date.parse("2026-12-18");

console.log(parsedDate);


// 14. Compare Two Dates

let date1 = new Date("2026-12-18");
let date2 = new Date("2026-12-25");

console.log(date1 < date2); // true
console.log(date1 > date2); // false


// 15. Calculate Difference Between Dates

let startDate = new Date("2026-12-18");
let endDate = new Date("2026-12-25");

let difference = endDate - startDate;

let days = difference / (1000 * 60 * 60 * 24);

console.log(days); // 7


// 16. Practical Example: Order Timestamp

let order = {
    id: 101,
    product: "Laptop",
    createdAt: new Date().toISOString()
};

console.log(order);


/*
====================================================
IMPORTANT POINTS
====================================================

1. JavaScript months start from 0.
2. getDay() returns weekday (0 = Sunday).
3. getDate() returns day of the month.
4. Date.now() returns current timestamp in milliseconds.
5. getTime() returns timestamp in milliseconds.
6. Date objects are mutable.
7. toISOString() always returns UTC time.
8. toLocaleString() formats according to locale settings.

PROFESSIONAL USE:
- createdAt and updatedAt timestamps
- Order and payment history
- Attendance management
- Booking and scheduling
- Date comparison and expiration checks

====================================================
INTERVIEW QUESTIONS
====================================================

Q1. What is the difference between getDay() and getDate()?

getDay()   = Day of week (0-6)
getDate()  = Day of month (1-31)

Q2. What does Date.now() return?

Current timestamp in milliseconds.

Q3. Why are JavaScript months zero-indexed?

January starts at 0 and December ends at 11.

Q4. What is the difference between toISOString()
and toLocaleString()?

toISOString()  = Standard UTC representation.
toLocaleString() = Locale-based date and time format.

====================================================
*/
