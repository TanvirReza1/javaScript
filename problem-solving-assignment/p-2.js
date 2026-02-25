function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  const char = str.toUpperCase().split(" ").join("");
  return char;
}
const result = onlyCharacter("Cy   bar- At  tac k  ");
console.log(result);
