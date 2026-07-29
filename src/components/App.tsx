// //Оновлення обʼєктів
// // src/App.tsx

// // src/App.tsx

// import { useState } from "react";

// interface Values {
//   x: number;
//   y: number;
// }

// export default function App() {
//   const [values, setValues] = useState<Values>({ x: 0, y: 0 });

//   const updateX = () => {
//     setValues({
//       ...values,
//       x: values.x + 1,
//     });
//   };

//   const updateY = () => {
//     setValues({
//       ...values,
//       y: values.y + 1,
//     });
//   };

//   return (
//     <div>
//       <p>
//         x: {values.x}, y: {values.y}
//       </p>
//       <button onClick={updateX}>Update x</button>
//       <button onClick={updateY}>Update y</button>
//     </div>
//   );
// }

// import { useState } from "react";

// export default function App() {
//   const [count, setCount] = useState(0);
//   const [isOpen, setIsOpen] = useState(false);

//   const handleClick = () => {
//     setCount(count + 1);
//   };

//   const toggleMessage = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     <>
//       <button onClick={handleClick}>Clicked: {count}</button>
//       <button onClick={toggleMessage}>
//         {isOpen ? "Hide message" : "Show message"}
//       </button>

//       {isOpen && <p>🎉 Surprise! You toggled me.</p>}
//     </>
//   );
// }

// //Локальність стану
// import ClickCounter from "./ClickCounter";

// export default function App() {
//   return (
//     <>
//       <ClickCounter />
//       <ClickCounter />
//     </>
//   );
// }

// // ХУКИ
// import { useState } from "react";

// export default function App() {
//   const [clicks, setClicks] = useState(0);

//   const handleClick = () => {
//     setClicks(clicks + 1);
//   };

//   return <button onClick={handleClick}>Current: {clicks}</button>;
// }
// // 1. Імпортуємо функцію useState
// import { useState } from "react";

// export default function App() {
//   // 2. Оголошуємо стан clicks
//   const [clicks, setClicks] = useState(0);

//   const handleClick = () => {
//     // 3. Використовуємо setClicks для зміни стану clicks
//     setClicks(clicks + 1);
//   };

//   return <button onClick={handleClick}>Current: {clicks}</button>;
// }
//+++++++++++++++++++++++++
// export default function App() {
//   let clicks = 0;

//   const handleClick = () => {
//     clicks = clicks + 1;
//     console.log(clicks);
//   };

//   return <button onClick={handleClick}>Current: {clicks}</button>;
// }

// export default function App() {
//   const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
//     console.log("Clicked!", event);
//     console.log("Target:", event.target); // сам <button>
//   };

//   return <button onClick={handleClick}>Click me!</button>;
// }

// export default function App() {
//   const handleClick = () => {
//     console.log("I'm a button!");
//   };

//   return;
//   <button onClick={() => console.log("Clicked!")}>Click me!</button>;
//   // ❌ Викликаємо функцію — вона спрацює одразу при рендері
//   // {
//   //   /* <button onClick={handleClick()}>Click me</button> */
//   // }

//   // // ✅ Передаємо функцію — все працює правильно
//   // <button onClick={handleClick}>Click me</button>;

//   // ✅ Те саме стосується й інлайн-функцій
//   // <button onClick={() => alert("Clicked!")}>Click me</button>;
// }

///+++++++++++++++++++++Techers repo
// import { useState } from "react";
// import ClickCounter from "./ClickCounter";
// import CountDisplay from "./CountDisplay";
// import TagsWidget from "./TagsWidget/TagsWidget";

// // const calc = () => {
// //   console.log("calc");
// //   return 5 + 5;
// // };

// export default function App() {
//   const [clicks, setClicks] = useState<number>(0);
//   const [isVisible, setIsVisible] = useState<boolean>(false);

//   // const [number, setNumber] = useState(calc())

//   // const handleClick = (event: React.MouseEvent<HTMLButtonElement> ) => {
//   //   console.log(event);
//   //   console.log("Hello world");
//   // };

//   const handleClick = () => {
//     setClicks(clicks + 1);
//     // setClicks(clicks + 1);
//     // setClicks(clicks + 1);
//     // setClicks(clicks + 1);
//     // setClicks((prevClicks) => prevClicks + 1);
//     // setClicks((prevClicks) => prevClicks + 1);
//     console.log(clicks);
//   };

//   console.log("render");

//   const toggle = () => {
//     // if (isVisible) {
//     setClicks(0);
//     // }
//     setIsVisible(!isVisible);
//   };

//   return (
//     <>
//       <h1>State in React</h1>
//       {/* <button onClick={handleClick}>Click</button> */}
//       {/* <button
//         onClick={() => {
//           console.log("Hello world");
//         }}
//       >
//         Click
//       </button> */}
//       <button onClick={toggle}>{isVisible ? "Hide" : "Show"}</button>
//       {isVisible && (
//         <>
//           <ClickCounter onUpdate={handleClick} />
//           <ClickCounter onUpdate={handleClick} />
//           <ClickCounter onUpdate={handleClick} />
//           <CountDisplay clicks={clicks} />
//         </>
//       )}
//       {/* <p>Counts: {clicks}</p> */}
//       <TagsWidget />
//     </>
//   );
// }
