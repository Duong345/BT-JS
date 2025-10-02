function checkNumber(num) {
  return new Promise((resolve, reject) => {
    if (num % 2 === 0) {
      resolve("Số chẵn");
    } else {
      reject("Số lẻ");
    }
  });
}
checkNumber(4)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
checkNumber(5)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
