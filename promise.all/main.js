function task1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task 1 hoàn thành");
    }, 1000);
  });
}
function task2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task 2 hoàn thành");
    }, 2000);
  });
}
function task3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task 3 hoàn thành");
    }, 1500);
  });
}
Promise.all([task1(), task2(), task3()]).then((results) => {
  console.log(results);
});
