// My
// Union для ідентифікаторів, які можуть бути рядком або числом
// let userId: string | number = 123;
// console.log("userId", userId);
// userId = "User"; //Ok
// console.log("userId", userId);
// userId = 13; // Ok
// console.log("userId", userId);
// userId = true; ///console.error();
// console.log("userId", userId);

// За допомогою об'єднання можна не тільки вказувати типи, а й задавати набір можливих значень для змінної.
// let currentTheme: "light" | "dark" = "light";
// currentTheme = "dark"; // ✅
// currentTheme = "blue";
// // ❌ Error: Type 'blue' is not assignable to type "light" | "dark".

// let status: "pending" | "shipped" | "delivered" = "pending"; // ✅
// status = "shipped"; // ✅
// status = "cancelled";
// // ❌ Error: Type 'cancelled' is not assignable to type "pending" | "shipped" | "delivered".

//Об'єднання також можна використовувати для типізації властивостей об'єкта
// interface User {
//   id: number;
//   role: "admin" | "user"

// }
// const Poly: User = {
//   id: 1,
//   role: "admin"

// }
// const Jozep: User = {
//   id: 7,
//   role: "user"
//  }

// //Власні та літеральні типи
// type Id = string | number;
// let productId: Id = "45gkw8"; // ✅
// productId = 856; // ✅
// productId = false; // ❌ Error: Type 'boolean' is not assignable to type 'Id'.
// /// Літеральні типи
// type OrderStatus = "pending" | "shipped" | "delivered" | "canceled";
// let status: OrderStatus = "pending"; // ✅
// status = "shipped"; // ✅
// status = "returned"; // ❌ Error: Type '"returned"' is not assignable to type 'OrderStatus'.
///Intersection (&)
//Intersection дозволяє створювати новий тип, який поєднує властивості двох або більше існуючих типів.
// // Базова структура HTTP-відповіді
// interface HttpResponse {
//   status: number;
//   message: string;
// }
// // Специфічна відповідь для користувача
// interface UserData {
//   id: number;
//   name: string;
//   email: string;
// }
// // Поєднання базової відповіді з даними користувача
// type UserResponse = HttpResponse & { data: UserData };

// const response: UserResponse = {
//   status: 200,
//   message: "Success",
//   data: {
//     id: 1,
//     name: "Alice",
//     email: "alice@example.com"
//   }
// };

// console.log(response.data.name); // Alice
///!!!!!!!!!!!!!!!! Коли використовувати type, а коли interface?
//-----------Використовуйте interface, якщо описуєте структуру об'єкта.
//-----------Використовуйте type, якщо створюєте об'єднання типів (Union), перетини (Intersection), літеральні значення або складні структури даних.
///

//
// /**
//  * - Union
//  * - Літеральні типи
//  */

// /***************** 1 *****************/
// // type ArrayElement = string | number | boolean;
// // const arr: ArrayElement[] = ["1", 2, true, "3", 4, 5];

// // const arr1: (string | number)[] = [1, "2"];

// /***************** 2 *****************/
// // "pending", "shipped", "delivered", "canceled"
// // type Status = "pending" | "shipped" | "delivered" | "canceled";
// // let status: Status = "pending";
// // status = "shipped";
// // status = "delivered";

// /***************** 3 *****************/
// // delivery: "drone", "courier", "pickup"
// // deliveryTime: "morning", "afternoon", "evening"

// type DeliveryTime = "morning" | "afternoon" | "evening";

// interface Order {
//   username: string;
//   email: string;
//   total: number;
//   delivery: "drone" | "courier" | "pickup";
//   deliveryTime: DeliveryTime;
//   status: string;
// }

// const order: Order = {
//   username: "Jacob",
//   email: "j.mercer@mail.com",
//   total: 120,
//   delivery: "courier",
//   deliveryTime: "afternoon",
//   status: "shipped",
// };

// order.delivery = "drone";
// order.deliveryTime = "evening";
