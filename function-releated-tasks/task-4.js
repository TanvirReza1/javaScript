function count_zero(str) {
  let zero = 0;
  for (let count of str) {
    if (count === "0") {
      zero++;
    }
  }
  return zero;
}
const result = count_zero("1001001001");
console.log(result);
