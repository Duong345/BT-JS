function myMap(arr, callback) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    var newElement = callback(arr[i], i);
    result.push(newElement);
  }
  console.log(result);
}
function doubleNumber(num) {
  return num * 2;
}
myMap([1, 2, 3, 4, 5], doubleNumber);
