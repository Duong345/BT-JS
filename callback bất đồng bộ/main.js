function downloadFile(fileName, callback) {
  console.log(`đang xử lý file ${fileName}`);
  setTimeout(() => {
    console.log(`đang tải file ${fileName}`);
  }, 2000);
  setTimeout(() => {
    console.log(`tải xong file ${fileName}`);
  }, 3000);
}
function start() {}
downloadFile("file1.txt", start);
