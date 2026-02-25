function capitalizeWord(str) {
  let words = str.split(" ");
  let final = [];
  for (let word of words) {
    let capitalize = word.charAt(0).toUpperCase() + word.slice(1);
    final.push(capitalize);
  }
  return final.join(" ");
}
const result = capitalizeWord("hello world");
console.log(result);
