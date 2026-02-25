function avg(arr) {
  let sum = 0;
  for (let average of arr) {
    sum += average;
  }
  let res = sum / arr.length;
  return res;
}
const array = avg([1, 2, 3, 4, 5]);
console.log(array);
