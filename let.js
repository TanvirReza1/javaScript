let age = 20;
age = 21; // allowed ✅

if (true) {
  let age = 30;
  console.log(age); // 30
}

console.log(age); // 21


console.log(b); // ❌ Error: cannot access 'b' before initialization
let b = 20;
