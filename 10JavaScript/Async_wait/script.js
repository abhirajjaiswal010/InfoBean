//& Sync and async

//? Sync in jS
// ⚙️ Sync (Synchronous) – Like Standing in a Line
// You're at a food stall 🍔. You order, then wait until your food is ready before the next person can order.
// You can't do anything else until your turn is done.
// Everything happens step by step, in order.

//todo -> example of sync
// console.log(1);
// console.log(2);
// console.log(3);

//? Async in js
// Now, imagine ordering food online 🍕.
// You place the order and don’t wait there. You go back to gaming 🎮 or studying 📚.
// When the food is ready, you get a notification.
// So things don’t block — they happen in the background, and you’re notified when done.

//todo -> for example

// console.log(1);
// setTimeout(() => {
//   console.log(2);
// }, 2000);
// console.log(3);

//& kaise pata chale ki sync hai ya phir async

//? if you use this , than program is "ASYNC"
// setTimeout
// setInterval
// Promises
// fetch
// axios
// XMLHttpRequest

//& js is not Assynchronous
//? async ka mtlb hota do kaam ek saath hona
//? there two concept "main Stack " & "side stack"
//* main stack => it gives output{execution}
//? sync code alway go to main stack
//* side stack => store temp async data , pehle main stack ka data exceute hoga then side stack ka data execute hoga
//? main stack and side stack made call with "event loop"

//for example

// console.log("hey");
// console.log("hey2");
// setTimeout(() => {
//   console.log("hey 3");
// }, 0);
// console.log("hey4");
//output
// hey  //main stack
// hey2 //main stack
// hey4 //main stack
// hey3 //side stack

//& aync likhne ke liye
//? request bheja
//fetch
//axios
//promises
//setTimeout
//setInterval
//? request complete hojaye
//then catch
//callbacks
//async wait
//& promises

//? for examplpe
// var ans = new Promise((res, rej) => {
//   if (true) {
//     return res();
//   } else {
//     return rej();
//   }
// });

// ans.then(() => {
//   console.log("hi");
// });
// ans.catch(()=>{
//   console.log("bye");

// })

//? if no. is less than 5 print below otherwise above

// var n = Math.floor(Math.random() * 10);
// console.log("random no. : " + n);
// var ans = new Promise((res, rej) => {
//   if (n < 5) {
//     return res();
//   } else {
//     return rej();
//   }
// });

// ans.then(() => {
//   console.log("below");
// });
// ans.catch(() => {
//   console.log("above");
// });

//? task by promise

// var ans = new Promise((res, rej) => {
//   return res("first come home");
// });

// var p2 = ans.then((data) => {
//   console.log(data);
//   return new Promise((res, rej) => {
//     return res("gate kholo aur gate lago");
//   });
// });

// var p3 = p2.then((data) => {
//   console.log(data);
//   return new Promise((res, rej) => {
//     return res("cook the food");
//   });
// });

// p3.then((data) => {
//   console.log(data);
// });


//& async await
//?async and await are modern ways to handle promises in JavaScript.
//async function always returns a promise.
// Inside that function, you use await to wait for a promise to finish before moving to the next line.

// for example
// function delay(ms) {
//   return new Promise(resolve => setTimeout(resolve, ms));
// }

// async function fetchData() {
//   console.log("Start");

//   await delay(2000); // waits 2 seconds
//   console.log("Data fetched!");

//   await delay(1000); // waits 1 more second
//   console.log("Processed!");

//   console.log("End");
// }

// fetchData();
