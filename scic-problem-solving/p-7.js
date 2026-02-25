function evenNumber(arr) {
  let newArr = [];
  for (let x of arr) {
    if (x % 2 == 0) {
      newArr.push(x);
    }
  }
  return newArr;
}
const final = evenNumber([1, 2, 3, 4, 5, 6]);

console.log(final);
