function odd_even(integer) {
  if (integer % 2 === 0) {
    return "even";
  } else {
    return "odd";
  }
}

const result = odd_even(33);
console.log(result);
