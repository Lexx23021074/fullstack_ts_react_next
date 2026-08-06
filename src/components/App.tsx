import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
// import axios from "axios";
import SearchForm from "./SearchForm";
import ArticleList from "./ArticleList";
import { fetchArticles } from "../services/articleService";
import ReactPaginate from 'react-paginate';
import Pagination from './Pagination';

export default function App() {
const [topic, setTopic] = useState('');

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['articles', topic, currentPage],
    queryFn: () => fetchArticles(topic, currentPage),
    enabled: topic !== '',
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.nbPages ?? 0;

  const handleSearch = async (newTopic: string) => {
    setTopic(newTopic);
    setCurrentPage(1);
  };



  // const [topic, setTopic] = useState("");
  // const [currentPage, setCurrentPage] = useState(1);
  // const { data, isLoading, isError } = useQuery({
  //   queryKey: ["articles", topic, currentPage],
  //   queryFn: () => fetchArticles(topic, currentPage),
  //   enabled: topic !== "",
  //   placeholderData: keepPreviousData,
  // });

  // const totalPages = data?.nbPages ?? 0;

  // const handleSearch = async (newTopic: string) => {
  //   setTopic(newTopic);
  //   setCurrentPage(1);
  // };

  // const fetchPerson = async (id: number) => {
  //   const response = await axios.get(`https://swapi.info/api/people/${id}`);
  //   return response.data;
  // };
  // const fetchCharacter = async (id: string) => {
  //   const [topic, setTopic] = useState("");
  //   const [currentPage, setCurrentPage] = useState(1);
  //   const { data, isLoading, isError } = useQuery({
  //     queryKey: ["articles", topic, currentPage],
  //     queryFn: () => fetchArticles(topic, currentPage),
  //     enabled: topic !== "",
  //     placeholderData: keepPreviousData,
  //   });
  //   const totalPages = data?.nbPages ?? 0;

  //   const handleSearch = async (newTopic: string) => {
  //     setTopic(newTopic);
  //     setCurrentPage(1);
  //   };

  //   const response = await axios.get(`https://swapi.info/api/people/${id}`);
  //   return response.data;
  // };
  // export default function App() {
  //   const [characterId, setCharacterId] = useState("");

  //   const { data, isLoading, isError, error } = useQuery({
  //     queryKey: ["character", characterId],
  //     queryFn: () => fetchCharacter(characterId),
  //     enabled: characterId !== "",
  //   });

  //   const handleSearch = (formData: FormData) => {
  //     const id = formData.get("id") as string;
  //     setCharacterId(id);
  //   };

  // const [count, setCount] = useState(1);

  // const { data, error, isLoading, isError } = useQuery({
  //   queryKey: ["person", count],
  //   queryFn: () => fetchPerson(count),
  // });

  return (
    <>
      <SearchForm onSubmit={handleSearch} />
      {isSuccess && totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}

      
      {/* <SearchForm onSubmit={handleSearch} />
      <p>
        Current page {currentPage} | Total pages {totalPages}
      </p>
      <button
        onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
      >
        Previous
      </button>
      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        Next
      </button> */}
      {/* <form action={handleSearch}>
        <input
          type="text"
          name="id"
          placeholder="Enter character ID"
        />
        <button type="submit">Search</button>
      </form> */}
      {/* <button onClick={() => setCount(count + 1)}>Get </button> */}
      {isLoading && <p>Loading...</p>}
      {isError && <p>Whoops, something went wrong! Please try again!</p>}
      {/* {isError && <p>An error occurred: {error.message}</p>} */}
      {/*data && <pre>{JSON.stringify(data, null, 2)}</pre>*/}
      {data && data.hits.length > 0 && <ArticleList items={data.hits} />}
    </>
  );
}
