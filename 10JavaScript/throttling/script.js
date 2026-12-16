let span_text = document.querySelector("h2 span");
document.addEventListener("mousemove", () => {
  updateNumber();
});

const updateNumber = throttling(() => {
  span_text.innerHTML = ++span_text.innerHTML;
}, 500);
//create throttling

const throttling = (func, delay) => {
  return (...args) => {
    setTimeout(() => {
      func(...args);
    }, delay);
  };
};
