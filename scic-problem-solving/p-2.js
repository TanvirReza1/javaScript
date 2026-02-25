function vowels(str) {
  let count = 0;
  let vowels = "AEIOUaeiou";

  for (let i of str) {
    if (vowels.includes(i)) {
      count++;
    }
  }
  return count;
}

const reslut = vowels("programming");
console.log(reslut);

// or

function check(word) {
  let calc = 0;
  const lowerCase = word.toLowerCase();
  for (let x of lowerCase) {
    if (x === "a" || x === "e" || x === "i" || x === "o" || x === "u") {
      calc++;
    }
  }
  return calc;
}

const final = check("tanvIr");
console.log(final);
