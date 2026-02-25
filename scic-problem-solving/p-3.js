function palindrome(str) {
  const rev = str.split("").reverse().join("");
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== rev[i]) {
      return false;
    }
  }
  return true;
}
const result = palindrome("hello");
console.log(result);
