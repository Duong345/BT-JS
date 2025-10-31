function login(username, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(` username=${username}  password=${password}`);
      resolve(123);
    }, 1000);
  });
}
function getUserData(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Dữ liệu user ${userId}`);
    }, 1000);
  });
}
function showDashboard(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Hiển thị trang dashboard với ${data}`);
    }, 1000);
  });
}
login("Dương", "123456")
  .then((userId) => {
    return getUserData(userId);
  })
  .then((data) => {
    console.log(data);
    return showDashboard(data);
  })
  .then((result) => {
    console.log(result);
  });
