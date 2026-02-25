function sum(arr) {
  let sum = 0;
  for (let x of arr) {
    sum += x;
  }
  return sum;
}
const result = sum([1, 2, 3, 4]);
console.log(result);

