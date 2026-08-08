"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getTrending,
  getNowPlaying,
  getTopRated,
  getMoviesByGenre,
  getMoviesByLanguage,
  getMoviesByCountry,
  searchMovies,
  getMovieDetails,
  getSimilarMovies,
  getMovieRecommendations,
  GENRE_IDS,
  MOCK_MOVIES,
  hasApiKey,
} from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

const useMockFallback = !hasApiKey();

export function useTrending() {
  return useQuery({
    queryKey: ["trending"],
    queryFn: () => (useMockFallback ? Promise.resolve(MOCK_MOVIES) : getTrending("week")),
    staleTime: 5 * 60 * 1000,
  });
}

export function useNowPlaying() {
  return useQuery({
    queryKey: ["now_playing"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES, page: 1, total_pages: 1, total_results: MOCK_MOVIES.length }) : getNowPlaying()),
    staleTime: 5 * 60 * 1000,
  });
}

export function useTopRated() {
  return useQuery({
    queryKey: ["top_rated"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES, page: 1, total_pages: 1, total_results: MOCK_MOVIES.length }) : getTopRated()),
    staleTime: 10 * 60 * 1000,
  });
}

export function useActionMovies() {
  return useQuery({
    queryKey: ["movies", "action"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES.filter(m => m.genre_ids.includes(28)), page: 1, total_pages: 1, total_results: 4 }) : getMoviesByGenre(GENRE_IDS.action)),
    staleTime: 10 * 60 * 1000,
  });
}

export function useHorrorMovies() {
  return useQuery({
    queryKey: ["movies", "horror"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES, page: 1, total_pages: 1, total_results: MOCK_MOVIES.length }) : getMoviesByGenre(GENRE_IDS.horror)),
    staleTime: 10 * 60 * 1000,
  });
}

export function useComedyMovies() {
  return useQuery({
    queryKey: ["movies", "comedy"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES.filter(m => m.genre_ids.includes(35)), page: 1, total_pages: 1, total_results: 3 }) : getMoviesByGenre(GENRE_IDS.comedy)),
    staleTime: 10 * 60 * 1000,
  });
}

export function useSciFiMovies() {
  return useQuery({
    queryKey: ["movies", "sci_fi"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES.filter(m => m.genre_ids.includes(878)), page: 1, total_pages: 1, total_results: 3 }) : getMoviesByGenre(GENRE_IDS.sci_fi)),
    staleTime: 10 * 60 * 1000,
  });
}

export function useRomanceMovies() {
  return useQuery({
    queryKey: ["movies", "romance"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES, page: 1, total_pages: 1, total_results: MOCK_MOVIES.length }) : getMoviesByGenre(GENRE_IDS.romance)),
    staleTime: 10 * 60 * 1000,
  });
}

export function useAnimeMovies() {
  return useQuery({
    queryKey: ["movies", "anime"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES, page: 1, total_pages: 1, total_results: MOCK_MOVIES.length }) : getMoviesByGenre(GENRE_IDS.anime)),
    staleTime: 10 * 60 * 1000,
  });
}

export function useBollywoodMovies() {
  return useQuery({
    queryKey: ["movies", "bollywood"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES.slice(0, 6), page: 1, total_pages: 1, total_results: 6 }) : getMoviesByLanguage("hi")),
    staleTime: 10 * 60 * 1000,
  });
}

export function useIndianMovies() {
  return useQuery({
    queryKey: ["movies", "indian"],
    queryFn: () => (useMockFallback ? Promise.resolve({ results: MOCK_MOVIES.slice(0, 8), page: 1, total_pages: 1, total_results: 8 }) : getMoviesByCountry("IN")),
    staleTime: 10 * 60 * 1000,
  });
}

export function useMovieDetails(id: number | null) {
  return useQuery({
    queryKey: ["movie", id],
    queryFn: () => {
      if (!id) return null;
      if (useMockFallback) return Promise.resolve(MOCK_MOVIES.find(m => m.id === id) || MOCK_MOVIES[0]);
      return getMovieDetails(id);
    },
    enabled: id !== null,
    staleTime: 15 * 60 * 1000,
  });
}

export function useSimilarMovies(id: number | null) {
  return useQuery({
    queryKey: ["similar", id],
    queryFn: () => {
      if (!id) return [];
      if (useMockFallback) return Promise.resolve(MOCK_MOVIES.slice(0, 6));
      return getSimilarMovies(id);
    },
    enabled: id !== null,
    staleTime: 15 * 60 * 1000,
  });
}

export function useRecommendedMovies(id: number | null) {
  return useQuery({
    queryKey: ["recommended", id],
    queryFn: () => {
      if (!id) return [];
      if (useMockFallback) return Promise.resolve(MOCK_MOVIES.slice(0, 12));
      return getMovieRecommendations(id);
    },
    enabled: id !== null,
    staleTime: 15 * 60 * 1000,
  });
}

export function useSearch(query: string) {
  return useQuery({
    queryKey: ["search", query],
    queryFn: () => {
      if (useMockFallback) {
        const filtered = MOCK_MOVIES.filter(m =>
          m.title.toLowerCase().includes(query.toLowerCase())
        );
        return Promise.resolve({ results: filtered, page: 1, total_pages: 1, total_results: filtered.length });
      }
      return searchMovies(query);
    },
    enabled: query.length >= 2,
    staleTime: 2 * 60 * 1000,
  });
}
