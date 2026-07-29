//Локальність стану
import { useState } from "react";

export default function ClickCounter() {
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    setClicks(clicks + 1);
  };

  return <button onClick={handleClick}>Clicked: {clicks}</button>;
}

// /**
//  * - Зберігає стан count
//  * - Збільшує поточне значення count при onClick
//  * - Рендериться у App
//  */

// import { useState } from "react";

// interface ClickCounterProps {
//   onUpdate: () => void;
// }

// export default function ClickCounter({ onUpdate }: ClickCounterProps) {
//   const [clicks, setClicks] = useState(0);

//   const handleClick = () => {
//     setClicks(clicks + 1);
//     onUpdate()
//   };

//   // return <button onClick={onUpdate}>{clicks}</button>;
//   return <button onClick={handleClick}>{clicks}</button>;
// }
