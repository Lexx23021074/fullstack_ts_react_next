// My Stydying
// Існує два основних способи оголошення масивів:
// 1
const numbers: number[] = [1, 2, 3, 4, 5];
console.log("numbers", numbers);
console.log("numbers.length", numbers.length);
console.log("numbers.includes(3)", numbers.includes(3));

// const namess: string[] = ['Alice', 'Bob', 'Charlie'];
//2 Альтернативний синтаксис:
// const numbers: Array<number> = [1, 2, 3, 4, 5];
// // const namess: Array<string> = ['Alice', 'Bob', 'Charlie'];
// numbers.push(4)
// console.log('numbers', numbers);
// //numbers.push("4") console.error();

// Типізація масиву об'єктів
interface User {
  name: string;
  age: number;
}

//const users: User[] = [
const users: Array<User> = [
  // альтернативно через generic//
  { name: "Alece", age: 25 },
  { name: "Jacob", age: 30 },
];
console.log("виводить масив зі всім вмістом", users);
users.forEach((user) => {
  console.log("user.name", user.name);
  console.log("user.age", user.age);
});
console.log(
  "users.map(u => u.name)",
  users.map((u) => u.name),
);
console.log(
  "users.map(u => u.age)",
  users.map((u) => u.age),
);
console.log("users.length", users.length);

// Teachers course

/**
 * - Типізація масивів: тип[] та Array<тип>
 * - Підказки методів та властивостей
 * - Типізація масиву об'єктів
 */

// /***************** 1 *****************/
// const planets: string[] = [
//   "Mercury",
//   "Venus",
//   "Earth",
//   "Mars",
//   "Jupiter",
//   "Saturn",
//   "Uranus",
//   "Neptune",
// ];

// // const planets: Array<string> = [
// //   "Mercury",
// //   "Venus",
// //   "Earth",
// //   "Mars",
// //   "Jupiter",
// //   "Saturn",
// //   "Uranus",
// //   "Neptune",
// // ];

// /***************** 2 *****************/
// interface Order {
//   email: string;
//   total: number;
// }

// const orders: Order[] = [
//   { email: "j.mercer@mail.com", total: 120 },
//   { email: "emily.watts@mail.com", total: 85 },
//   { email: "liam.smith@mail.com", total: 200 },
//   { email: "sophia.jones@mail.com", total: 150 },
//   { email: "noah.brown@mail.com", total: 95 },
// ];

// const emails = orders.map((order) => order.email);

// /***************** 3 *****************/

// const names: string[] = ["Alice", "Bob"];

// // I
// const name = names[5];

// if (name) {
//   name.toUpperCase();
// }

// // II
// console.log(names[5]?.toUpperCase());
