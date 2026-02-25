// 1
var score = 10;
var score = 20; // allowed
score = 30; // allowed
console.log(score); // 30

if (true) {
  var score = 40; // same variable (function scoped!)
}
console.log(score); // 40 ✅ surprising bug

// var ignore block scope that's why it is function scope

// 2
function test() {
  var score = 10;
  var score = 20; // ✅ allowed: same function, var allows redeclare
}

console.log(score); // ❌ Error: score not defined outside function

// 3
function test() {
  if (true) {
    var score = 50; // same function scope
  }
  console.log(score); // 50
}

// hoisting
console.log(a); // undefined
var a = 10;
