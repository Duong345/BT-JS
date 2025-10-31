function Login(userName, password, callback) {
  setTimeout(() => {
    console.log("Login thành công");
    callback(1);
  }, 1000);
}

function getUserData(userId, callback) {
  setTimeout(() => {
    console.log(`Đã lấy thông tin user có id=${userId}`);
    callback(1);
  }, 1000);
}

function showTodo(todoId, callback) {
  setTimeout(() => {
    console.log(`Đã lấy todo của user với todoId=${todoId}`);
    callback();
  }, 1000);
}

Login("Dương", "123456", (userId) => {
  getUserData(userId, (todoId) => {
    showTodo(todoId, () => {
      console.log("Hoàn tất quy trình!");
    });
  });
});
