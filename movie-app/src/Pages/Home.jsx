import MovieCard from "../components/movieCard";
import Loader from "../components/Loader";
import Error from "../components/Error";
import { usePopularMovies } from "../hooks/useMovies";

const Home = () => {
  const { data, isLoading, isError } = usePopularMovies();

  if (isLoading) return <Loader />;
  if (isError) return <Error message="Failed to load movies." />;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Popular Movies</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {data?.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;
