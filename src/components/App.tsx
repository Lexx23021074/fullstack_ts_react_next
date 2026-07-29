import { useState } from "react";
import axios from "axios";
import OrderForm from "./OrderForm";
import SearchForm from "./SearchForm";

interface Article {
  objectID: string;
  title: string;
  url: string;
}

interface ArticlesHttpResponse {
  hits: Article[];
}

export default function App() {
  // 1. Оголошуємо і типізуємо стан
  const [articles, setArticles] = useState<Article[]>([]);

  // Повноцінна функція для пошуку
  const handleSearch = async (topic: string) => {
    try {
      const response = await axios.get<ArticlesHttpResponse>(
        `https://hn.algolia.com/api/v1/search?query=${topic}`,
      );
      console.log(response.data);
      // 2. Записуємо дані в стан після запиту
      setArticles(response.data.hits);
    } catch (error) {
      console.error("Error fetching articles:", error);
    }
  };

  const handleOrder = (data: string) => {
    console.log("Order received from ", data);
  };

  return (
    <>
      <h1>Place your order</h1>
      <OrderForm onSubmit={handleOrder} />
      <SearchForm onSubmit={handleSearch} />

      {/* Тут можна вивести список знайдених статей */}
      <ul>
        {articles.map((article) => (
          <li key={article.objectID}>
            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
            >
              {article.title}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

// класичний варіант форми
// export default function App() {
//   const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     const form = event.currentTarget;

//     const formData = new FormData(form);
//     const username = formData.get("username");
//     form.reset();
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="text"
//         name="username"
//       />
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
