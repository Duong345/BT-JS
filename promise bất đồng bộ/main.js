function downloadFile(fileName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`đang tải file ${fileName}`);
      resolve(`tải xong file ${fileName}`);
    }, 2000);
  });
}
downloadFile("music.mp3").then(() => {
  console.log("tải xong file music.mp3");
});
