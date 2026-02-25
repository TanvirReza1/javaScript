const marks = [45, 65, 26, 17, 65, 76, 34, 65, 23, 87, 100];
function getMax(numbers) {
  let max = numbers[0];
  for (let number of numbers) {
    if (number > max) {
      max = number;
    }
  }
  return max;
}
const result = getMax(marks);
console.log(result);
