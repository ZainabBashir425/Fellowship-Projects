import axios from "axios";

const API_KEY = "a8527f329400708a2bab3fdafb80f4bf"; 
const BASE_URL = "https://api.themoviedb.org/3";

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export default tmdbApi;
