const array = [33, 23, 34, 45, 56, 67];
array.sort(function (a, b) {
  return a - b;
});

console.log(array);

const array2 = [34, 453, 234, 6, 56, 76213];
array2.sort(function (a, b) {
  return b - a;
});
console.log(array2);
