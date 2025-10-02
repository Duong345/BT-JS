function calculate(a, b, callback) {
  callback(a, b);
}
function add(a, b) {
  console.log(a + b);
}
function subtract(a, b) {
  console.log(a - b);
}
function multiply(a, b) {
  console.log(a * b);
}
calculate(5, 3, add);
calculate(5, 3, subtract);
calculate(5, 3, multiply);
