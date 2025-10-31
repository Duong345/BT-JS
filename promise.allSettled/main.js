function task1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task 1 ok");
    }, 1000);
  });
}
function task2() {
  return new Promise((reject) => {
    setTimeout(() => {
      reject("Task 2 lỗi");
    }, 2000);
  });
}
function task3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Task 3 ok");
    }, 1500);
  });
}
Promise.allSettled([task1(), task2(), task3()]).then((results) => {
  console.log(results);
});
