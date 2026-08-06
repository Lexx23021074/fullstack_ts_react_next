import axios from "axios";
import { useEffect, useState } from "react";
import Timer from "../Timer";
import Modal from "./Modal";

interface Character {
  name: string;
  height: number;
}

export default function App() {
  const [count, setCount] = useState(0);
  const [person, setPerson] = useState<Character | null>(null);
  // const [clicks, setClicks] = useState(0);
  const [clicks, setClicks] = useState(() => {
    const savedClicks = window.localStorage.getItem("saved-clicks");
    if (savedClicks !== null) {
      return JSON.parse(savedClicks);
    }
    return 0;
  });

  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);

  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    console.log(`Effect ran for: ${count}`);

    console.log("You can see me only once!");
    // 1. Оголошуємо асинхронну функцію
    async function fetchChracter() {
      const response = await axios.get(
        `https://swapi.info/api/people/${count}`,
      );
      setPerson(response.data);
    }
    // 2. Викликаємо її одразу після оголошення
    fetchChracter();
  }, [count]);
  useEffect(() => {
    localStorage.setItem("saved-clicks", JSON.stringify(clicks));
  }, [clicks]);
  return (
    <>
      <h2>The count is {count}</h2>
      <button onClick={() => setCount(count + 1)}>Get next character</button>
      <button onClick={() => setClicks(clicks + 1)}>
        You clicked {clicks} times
      </button>
      <button onClick={() => setClicks(0)}>Reset</button>
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Hide timer" : "Show timer"}
      </button>
      {isOpen && <Timer />}
      <pre>{JSON.stringify(person, null, 2)}</pre>
      <div>
        <h1>Main content of the page</h1>
        <button onClick={openModal}>Open modal</button>
        {isModalOpen && (
          <Modal onClose={closeModal}>
            <h2>Modal Title</h2>
            <p>This is some content inside the modal.</p>
          </Modal>
        )}
      </div>
    </>
  );
}
