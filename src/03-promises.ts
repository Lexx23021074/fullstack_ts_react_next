///Типізація промісів
//
// const getData = (): Promise<string> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve("Hello, TypeScript!"), 1000);
//   });
// };

// getData().then((result) => console.log(result)); // "Hello, TypeScript!"
//приклад типізації проміса, який виконається з об’єктом:
// interface User {
//   id: number;
//   name: string;
// }

// const getUser = (): Promise<User> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve({ id: 1, name: "Alice" }), 1000);
//   });
// }

// getUser().then((user) => console.log(user.name)); // "Alice"

// // //якщо потрібно типізувати проміс із масивом:
// const getUsers = (): Promise<User[]> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve([
//       { id: 1, name: "Alice" },
//       { id: 2, name: "Bob" }
//     ]), 1000);
//   });
// };

// getUsers().then((users) => console.log(users[0].name)); // "Alice"

// //

//

//

//

/**
 * Типізація промісів
 *
 *
 *
 * Явна типізація `Promise<T>` і використання `.then` з типізованими результатами
 */

/* ---------- 1. Promise<> ---------- */
// const getData = (): Promise<string> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve("Hello, TypeScript!"), 3000);
//   });
// };
// console.log(getData());
// getData().then((data) => console.log(data));
// getData().then(console.log);

/* ---------- 2. Promise<T> з об'єктом ---------- */
// interface User {
//   id: number;
//   name: string;
// }

// const getUser = (): Promise<User> => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve({ id: 1, name: "Alice" }), 300);
//   });
// };

// getUser().then(console.log);

/* ---------- 3. Promise<T> з масивом об'єктів ---------- */

// const getUsers = (): Promise<User[]> => {
//   return new Promise((resolve) => {
//     setTimeout(
//       () =>
//         resolve([
//           { id: 1, name: "Alice" },
//           { id: 2, name: "Bob" },
//         ]),
//       300,
//     );
//   });
// };

// getUsers().then(console.log);
