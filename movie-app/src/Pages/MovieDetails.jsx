
import { useParams } from "react-router-dom";
import { useMovieDetails } from "../hooks/useMovies";
import Loader from "../components/Loader";
import Error from "../components/Error";

const MovieDetails = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useMovieDetails(id);

  if (isLoading) return <Loader />;
  if (isError) return <Error message="Movie not found." />;

  return (
    <div className="p-6 flex flex-col md:flex-row gap-8">
      <img
        src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
        alt={data.title}
        className="rounded-xl w-full md:w-1/3 h-96"
      />
      <div>
        <h1 className="text-4xl font-bold">{data.title}</h1>
        <p className="mt-4 text-gray-700">{data.overview}</p>
        <p className="mt-4 font-semibold">
          Release Date: {data.release_date}
        </p>
        <p className="mt-2">Rating: {data.vote_average}</p>
      </div>
    </div>
  );
};

export default MovieDetails;
