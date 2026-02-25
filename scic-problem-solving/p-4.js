function getMax(arr) {
  const max = Math.max(...arr);
  return max;
}
const result = getMax([5, 1, 9, 3]);
console.log(result);

// or

function big(queue) {
  let highest = queue[0];

  for (let x of queue) {
    if (x > highest) {
      highest = x;
    }
  }
  return highest;
}
const final = big([33, 2, 44, 55, 11, 77]);
console.log(final);
