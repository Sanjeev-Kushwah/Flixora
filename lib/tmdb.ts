import axios from "axios";
import type { Movie, TMDBResponse, VideoResults, Credits } from "@/types/movie";
import {
  getTrendingMovies,
  getNowPlayingMovies,
  getTopRatedMovies,
  getPopularMovies,
  getUpcomingMovies,
  getMoviesByGenre as fetchMoviesByGenre,
  getMoviesByLanguage as fetchMoviesByLanguage,
  getMoviesByCountry as fetchMoviesByCountry,
  getMovieDetails as fetchMovieDetails,
  getSimilarMovies as fetchSimilarMovies,
  getMovieRecommendations as fetchMovieRecommendations,
  searchTMDBMovies,
} from "@/lib/services/tmdbService";

const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL || "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || "";
export const IMAGE_BASE = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE || "https://image.tmdb.org/t/p";

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY },
});

export const getImageUrl = (path: string | null, size: string = "w500"): string => {
  if (!path) return `https://via.placeholder.com/500x750/1a1a2e/gold?text=No+Image`;
  return `${IMAGE_BASE}/${size}${path}`;
};

export const getBackdropUrl = (path: string | null, size: string = "original"): string => {
  if (!path) return `https://via.placeholder.com/1920x1080/0a0a0a/gold?text=No+Backdrop`;
  return `${IMAGE_BASE}/${size}${path}`;
};

// Movie endpoints
export const getTrending = async (timeWindow: "day" | "week" = "week"): Promise<Movie[]> => {
  return getTrendingMovies(timeWindow);
};

export const getNowPlaying = async (page = 1): Promise<TMDBResponse<Movie>> => {
  return getNowPlayingMovies(page);
};

export const getTopRated = async (page = 1): Promise<TMDBResponse<Movie>> => {
  return getTopRatedMovies(page);
};

export const getUpcoming = async (page = 1): Promise<TMDBResponse<Movie>> => {
  return getUpcomingMovies(page);
};

export const getPopular = async (page = 1): Promise<TMDBResponse<Movie>> => {
  return getPopularMovies(page);
};

export const getMoviesByGenre = async (genreId: number, page = 1): Promise<TMDBResponse<Movie>> => {
  return fetchMoviesByGenre(genreId, page);
};

export const getMoviesByLanguage = async (language: string, page = 1): Promise<TMDBResponse<Movie>> => {
  return fetchMoviesByLanguage(language, page);
};

export const getMoviesByCountry = async (countryCode: string, page = 1): Promise<TMDBResponse<Movie>> => {
  return fetchMoviesByCountry(countryCode, page);
};

export const getMovieDetails = async (id: number): Promise<Movie> => {
  return fetchMovieDetails(id);
};

export const getMovieVideos = async (id: number): Promise<VideoResults> => {
  return tmdb.get<VideoResults>(`/movie/${id}/videos`).then(({ data }) => data);
};

export const getSimilarMovies = async (id: number): Promise<Movie[]> => {
  return fetchSimilarMovies(id);
};

export const getMovieRecommendations = async (id: number): Promise<Movie[]> => {
  return fetchMovieRecommendations(id);
};

export const searchMovies = async (query: string, page = 1): Promise<TMDBResponse<Movie>> => {
  return searchTMDBMovies(query, page);
};

// Genre IDs
export const GENRE_IDS = {
  action: 28,
  horror: 27,
  comedy: 35,
  sci_fi: 878,
  romance: 10749,
  anime: 16, // Animation
  thriller: 53,
  drama: 18,
  fantasy: 14,
};

// Fallback mock data for when API key is not set
export const MOCK_MOVIES: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.7,
    vote_count: 35000,
    release_date: "2014-11-07",
    genre_ids: [28, 12, 18],
    popularity: 98.5,
    original_language: "en",
    adult: false,
    video: false,
  },
  {
    id: 2,
    title: "Dune: Part Two",
    overview: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.5,
    vote_count: 12000,
    release_date: "2024-03-01",
    genre_ids: [878, 12],
    popularity: 95.2,
    original_language: "en",
    adult: false,
    video: false,
  },
  {
    id: 3,
    title: "Oppenheimer",
    overview: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.9,
    vote_count: 25000,
    release_date: "2023-07-21",
    genre_ids: [18, 36],
    popularity: 92.1,
    original_language: "en",
    adult: false,
    video: false,
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    overview: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions.",
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.4,
    vote_count: 42000,
    release_date: "2019-04-26",
    genre_ids: [28, 12, 878],
    popularity: 91.8,
    original_language: "en",
    adult: false,
    video: false,
  },
  {
    id: 5,
    title: "The Dark Knight",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests.",
    poster_path: null,
    backdrop_path: null,
    vote_average: 9.0,
    vote_count: 55000,
    release_date: "2008-07-18",
    genre_ids: [28, 80, 18],
    popularity: 94.5,
    original_language: "en",
    adult: false,
    video: false,
  },
  {
    id: 6,
    title: "Inception",
    overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.",
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.8,
    vote_count: 38000,
    release_date: "2010-07-16",
    genre_ids: [28, 878, 18],
    popularity: 93.7,
    original_language: "en",
    adult: false,
    video: false,
  },
  {
    id: 7,
    title: "Parasite",
    overview: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.6,
    vote_count: 28000,
    release_date: "2019-05-30",
    genre_ids: [35, 18, 53],
    popularity: 89.4,
    original_language: "ko",
    adult: false,
    video: false,
  },
  {
    id: 8,
    title: "Everything Everywhere All at Once",
    overview: "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes.",
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.1,
    vote_count: 18000,
    release_date: "2022-03-25",
    genre_ids: [28, 12, 35],
    popularity: 87.2,
    original_language: "en",
    adult: false,
    video: false,
  },
];

export const hasApiKey = (): boolean => {
  return Boolean(API_KEY && API_KEY !== "your_tmdb_api_key_here");
};
