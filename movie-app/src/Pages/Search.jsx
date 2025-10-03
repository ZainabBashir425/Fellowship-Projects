import { useState } from "react";
import { useMovieSearch } from "../hooks/useMovies";
import MovieCard from "../components/movieCard";
import Loader from "../components/Loader";
import Error from "../components/Error";

const Search = () => {
  const [query, setQuery] = useState("");
  const { data, isLoading, isError } = useMovieSearch(query);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Search Movies</h1>
      <input
        type="text"
        placeholder="Type to search..."
        className="w-full p-3 border rounded-xl mb-6"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {isLoading && <Loader />}
      {isError && <Error message="Something went wrong." />}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {data?.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Search;
