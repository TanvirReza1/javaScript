function outerCount() {
  let count = 10;
  function innerCount(user) {
    count++;
    console.log("the count is", user, count);
    return count;
  }
  return innerCount();
}
const result = outerCount();
console.log(result("karim"));
