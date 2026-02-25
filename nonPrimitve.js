let obj1 = { name: "reza" };
let obj2 = obj1;

obj2.name = "tanvir";

console.log(obj1);
console.log(obj2);

// 2
let products = [25, 15, 35];
let products2 = products;

products2[1] = 4;
console.log(products);
console.log(products2);

// solve the issue
// i
let array1 = [45, 34, 23, 56];
let array2 = [];

for (let arr of array1) {
  array2.push(arr);
}
console.log(array2);

// ii

let array3 = [34, 56, 234, 123, 5];

let array4 = Array.from(array3);
console.log(array4);

// iii

let array5 = [3, 234, 5, 534, 5];
let array6 = [...array5];
array6[2] = 1;
console.log(array6);

// iv

let array7 = [3, 5, 6, 23, 1, 6];
let array8 = [].concat(array7);
console.log(array8);

// shallow copy -copies only first level,as it array of array here it does not work
let arr1 = [
  [1, 2],
  [3, 4],
];
let arr2 = [...arr1];

arr2[0][0] = 100;

console.log(arr1); // changed 😳
console.log(arr2);

// solve by deep copy

console.log("deep copy");
let arr3 = [
  [4, 5],
  [3, 4],
];
let arr4 = structuredClone(arr3);

arr3[0][0] = 100;

console.log(arr3);
console.log(arr4);
