function isSame(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) {
    return "invalid";
  }
  
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}
const array1 = [22, 33, 44, 55];
const array2 = [22, 33, 44, 55];
const result = isSame(array1, array2);
console.log(result);
