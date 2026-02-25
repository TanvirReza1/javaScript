console.log("1");

async function getData() {
  console.log("2");

  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await res.json();

  console.log("3");
}

getData();

console.log("4");

//
console.log("------------------------");

console.log("1");

function getData() {
  console.log("2");

  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((res) => res.json())
    .then((data) => {
      console.log("3");
    });
}

getData();

console.log("4");

// 2
console.log("------------------------");

console.log("A");

async function test() {
  console.log("B");
  await fetch("/users");
  console.log("C");
}

test();

console.log("D");

//
console.log("------------------------");

console.log("A");

function test() {
  console.log("B");

  fetch("/users").then(() => {
    console.log("C");
  });
}

test();

console.log("D");

// 3
console.log("------------------------");

async function getData() {
  console.log("Start");

  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await res.json();

  console.log(data);
  console.log("End");
}

getData();

// 4
console.log("------------------------");

function loadData() {
  console.log("one");
  console.log("two");
  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((res) => res.json())
    .then((data) => console.log("data got"));
  console.log("four");
  console.log("five");
}

loadData();

// 5
console.log("------------------------");

async function loadData() {
  console.log("one");
  console.log("two");
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await res.json();
  console.log("data got await");

  console.log("four");
  console.log("five");
}

loadData();
