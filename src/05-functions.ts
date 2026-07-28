///Типізація функцій
// //Типізація аргументів
// function greet(name: string, age: number): void {
//   console.log(`Hello, my name is ${name} and I am ${age} years old.`);
// }
// greet("Alice", 30); // ✅
// greet(25, "Alice"); // ❌ Error: Argument of type 'number' is not assignable to parameter of type 'string'.

// //Тип значення, яке повертає функція
// function sum(a: number, b: number): number {
//   return a + b;
// }
// const result = sum(5, 10); // ✅ result матиме тип number
// console.log("result", result);
// function sum(a: number, b: number): number {
//   return "I'm a string"; // ❌ Error: Type 'string' is not assignable to type 'number'
// }
// function sum(a: number, b: number) {
//   return a + b;
// }

// const result = sum(5, 10); // ✅ TypeScript виведе тип як number

// // // TASK
// interface User {
//   id: number;
//   name: string;
// }
// const getUserNames = (users: User[]): string[] => {
//   return users.map((user) => user.name);
// };
// const userList: User[] = [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
//   { id: 3, name: "John" },
// ];

// const names = getUserNames(userList);
// console.log("names", names);
// // //Опціональні параметри
// function greet(name: string, age?: number) {
//   if (age !== undefined) {
//     console.log(`Hello, my name is ${name} and I am ${age}  years old.`);
//   } else {
//     console.log(`Hello, my name is ${name}.`);
//   }
// }
// greet("Alice", 30); // ✅
// greet("Bob"); // ✅
// greet("Jacob", true); // ❌
// // //Function Type (Тип функції)
// type AddFunction = (a: number, b: number) => number;

// const add: AddFunction = (x, y) => x + y;

// console.log(add(2, 3)); // 5
// const incorrectAdd: AddFunction = (x: string, y: string) => x + y;
// console.log("", incorrectAdd);
// // ❌ Error: Type '(x: string, y: string) => string' is
// // not assignable to type '(a: number, b: number) => number'.
// //

//

//

//

//

/**
 * - Типізація функцій
 * - Типізація аргументів
 * - Тип значення, яке повертає функція
 * - Опціональні параметри
 * - Типізація методів
 */

/***************** 1 *****************/

// function add(a: number, b: number): number {
//   return a + b;
// }

// const add = (a: number, b: number): number => a + b;

// const sum = add(1, 2);

/***************** 2 *****************/

// function add1(a: number, b: number): void {
//   console.log(a + b);
// }

// add1(1, 2);

/***************** 3 *****************/
// interface UserElement {
//   username: string;
//   age: number;
// }

// const userCollection: UserElement[] = [
//   { username: "poly", age: 20 },
//   { username: "jacob", age: 30 },
//   { username: "mango", age: 25 },
// ];

// function getUserNames(users: UserElement[]) {
//   return users.map((user) => user.username);
// }

// const names = getUserNames(userCollection);

// /***************** 4 *****************/
// function greet(username: string, age?: number) {
//   if (age !== undefined) {
//     console.log(`Hello, ${username}, who is ${age} years old`);
//   } else {
//     console.log(`Hello, ${username}`);
//   }
// }

// greet("poly", 15);

// greet("jacob");

/***************** 5 *****************/
// interface User {
//   username: string;
//   greet: (message: string) => void;
// }

// const jacob: User = {
//   username: "Jacob",
//   greet(message) {
//     console.log(message);
//   },
//   // greet: (message) => {
//   //   console.log(message);
//   // }
// };

// jacob.greet("Welcome");

/***************** 6 *****************/
interface Player {
  username: string;
  isOnline: boolean;
}

const allPlayers: Player[] = [
  { username: "poly", isOnline: false },
  { username: "jacob", isOnline: true },
  { username: "adrian", isOnline: false },
];

interface GamePlatform {
  getOnlinePlayers: (players: Player[]) => Player[];
  getPlayerNames: (players: Player[]) => string[];
}

const platform: GamePlatform = {
  getOnlinePlayers(players) {
    // return players.filter((player) => player.isOnline === true);
    return players.filter((player) => player.isOnline);
  },
  getPlayerNames(players) {
    return players.map((player) => player.username);
  },
};

platform.getOnlinePlayers(allPlayers);
platform.getPlayerNames(allPlayers);
