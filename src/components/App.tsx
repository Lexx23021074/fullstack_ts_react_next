import { useState } from "react";
import axios from "axios";
import OrderForm from "./OrderForm";
import SearchForm from "./SearchForm";
import type { Article } from "../types/article";
import ArticleList from "./ArticleList";

// це для прикладу виклик "секретних" даних з файлу .env
// const myKey = import.meta.env.VITE_API_KEY;

interface ArticlesHttpResponse {
  hits: Article[];
}

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState<false | true>(false);
  const [isError, setIsError] = useState(false);

  const handleSearch = async (topic: string) => {
    try {
      setIsLoading(true);
      setIsError(false);

      const response = await axios.get<ArticlesHttpResponse>(
        `https://hn.algolia.com/api/v1/search?query=${topic}`,
      );

      setArticles(response.data.hits);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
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

      {/* 1. Індикатор завантаження */}
      {isLoading && <p>Loading data, please wait...</p>}

      {/* 2. Повідомлення про помилку */}
      {isError && (
        <p>Whoops, something went wrong! Please try reloading this page!</p>
      )}

      {/* 3. Список статей (перевірте назву пропа: items чи itms) */}
      {articles.length > 0 && <ArticleList items={articles} />}
    </>
  );
}
