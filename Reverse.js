const array = [2, 34, 5, 21, 5];
const reverse = [];
for (let i = 0; i < array.length; i++) {
  reverse.unshift(array[i]);
}
console.log(reverse);

// 2
const array2 = [37, 44, 45, 32];

array2.reverse();

console.log(array2);

// 3

const array3 = [33, 453, 234, 123, 65];
const ulta = [];
for (let number of array3) {
  ulta.unshift(number);
}
console.log(ulta);

// 4
const array4 = [34, 234, 345, 5612, 45];
const ulta2 = [];
for (let i = array4.length - 1; i >= 0; i--) {
  ulta2.push(array4[i]);
}
console.log(ulta2);
