function removeDuplicates(arr) {
  let uniqueArr = [];
  for (let x of arr) {
    if (!uniqueArr.includes(x)) {
      uniqueArr.push(x);
    }
  }
  return uniqueArr;
}
const result = removeDuplicates([1, 2, 2, 3, 4, 4]);
console.log(result);

//
function removeSame(queue) {
  return [...new Set(queue)];
}
const final = removeSame([3, 3, 2, 3, 42, 4, 4, 21, 2]);
console.log(final);
