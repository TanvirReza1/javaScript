const country = "Bangladesh";
// country = "India"; ❌ Error

const user = { name: "Tanvir" };
user.name = "Reza"; // allowed ✅
console.log(user);

const user1 = [34, 56, 65, 32];
user1[1] = 4; // allowed ✅
console.log(user1);


console.log(c); // ❌ Error: cannot access 'c' before initialization
const c = 30;