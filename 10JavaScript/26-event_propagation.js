//?bubbling propagation ballon => room => house
// document.querySelector(".house").addEventListener("click", () => {
//   alert("i am house");
// });
// document.querySelector(".room").addEventListener("click", () => {
//   alert("i am room");
// });
// document.querySelector(".ballon").addEventListener("click", () => {
//   alert("i am ballon");
// });

//? want to stop it use stopPropagation()

// document.querySelector(".ballon").addEventListener("click", (e) => {
//   alert("i am ballon");
//   e.stopPropagation();
// });

//? caputring propagation  house=> room> ballon 

document.querySelector(".house").addEventListener("click", () => {
  alert("i am house");
},true);
document.querySelector(".room").addEventListener("click", () => {
  alert("i am room");
},true);
document.querySelector(".ballon").addEventListener("click", () => {
  alert("i am ballon");
},true);
