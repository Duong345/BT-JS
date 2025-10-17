function myMap(arr, callback) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    var newElement = callback(arr[i]);
    result.push(newElement);
  }
return result;
}
function doubleNumber(num) {
  return num * 2;
}
myMap([1, 2, 3, 4, 5], doubleNumber);
