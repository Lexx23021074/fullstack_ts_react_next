import { useState } from "react";
export default function App() {
  const [clicks, setClicks] = useState(0);
  return (
    <div>
      <button onClick={() => setClicks(clicks + 1)}>
        You clicked {clicks} times
      </button>
      <button onClick={() => setClicks(0)}>Reset</button>
    </div>
  );
}
