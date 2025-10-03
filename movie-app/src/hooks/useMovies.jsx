import { useQuery } from "@tanstack/react-query";
import tmdbApi from "../api/tmdbApi";

export const usePopularMovies = () =>
  useQuery({
    queryKey: ["popularMovies"],
    queryFn: async () => {
      const { data } = await tmdbApi.get("/movie/popular");
      return data.results;
    },
  });

export const useMovieSearch = (query) =>
  useQuery({
    queryKey: ["searchMovies", query],
    queryFn: async () => {
      if (!query) return [];
      const { data } = await tmdbApi.get("/search/movie", {
        params: { query },
      });
      return data.results;
    },
    enabled: !!query,
  });

export const useMovieDetails = (id) =>
  useQuery({
    queryKey: ["movie", id],
    queryFn: async () => {
      const { data } = await tmdbApi.get(`/movie/${id}`);
      return data;
    },
  });
