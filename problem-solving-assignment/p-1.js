function totalFine(num) {
  if (typeof num !== "number" || num <= 0) {
    return "Invalid";
  }
  const fine = num * 0.2 + 30;
  return num + fine;
}
const result = totalFine(-35);
console.log(result);
