"use client";

import { useState, useCallback } from "react";
import type { WatchlistItem, WatchHistoryItem } from "@/types/movie";
import type { Movie } from "@/types/movie";

function getWatchlist(): WatchlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("flixora_watchlist") || "[]");
  } catch {
    return [];
  }
}

function saveWatchlist(items: WatchlistItem[]): void {
  localStorage.setItem("flixora_watchlist", JSON.stringify(items));
}

function getHistory(): WatchHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("flixora_history") || "[]");
  } catch {
    return [];
  }
}

function saveHistory(items: WatchHistoryItem[]): void {
  localStorage.setItem("flixora_history", JSON.stringify(items));
}

export function useWatchlist() {
  const [watchlist, setWatchlistState] = useState<WatchlistItem[]>(getWatchlist);

  const addToWatchlist = useCallback((movie: Movie) => {
    const item: WatchlistItem = {
      id: movie.id,
      title: movie.title || movie.name || "",
      poster_path: movie.poster_path,
      vote_average: movie.vote_average,
      release_date: movie.release_date || movie.first_air_date || "",
      genre_ids: movie.genre_ids,
      addedAt: new Date().toISOString(),
    };
    setWatchlistState(prev => {
      const updated = prev.some(w => w.id === movie.id) ? prev : [item, ...prev];
      saveWatchlist(updated);
      return updated;
    });
  }, []);

  const removeFromWatchlist = useCallback((id: number) => {
    setWatchlistState(prev => {
      const updated = prev.filter(w => w.id !== id);
      saveWatchlist(updated);
      return updated;
    });
  }, []);

  const isInWatchlist = useCallback((id: number) => {
    return watchlist.some(w => w.id === id);
  }, [watchlist]);

  const toggleWatchlist = useCallback((movie: Movie) => {
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  }, [isInWatchlist, removeFromWatchlist, addToWatchlist]);

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist, toggleWatchlist };
}

export function useWatchHistory() {
  const [history, setHistoryState] = useState<WatchHistoryItem[]>(getHistory);

  const updateProgress = useCallback((movie: Movie, progress: number, duration: number) => {
    const item: WatchHistoryItem = {
      id: movie.id,
      title: movie.title || movie.name || "",
      poster_path: movie.poster_path,
      progress,
      duration,
      watchedAt: new Date().toISOString(),
    };
    setHistoryState(prev => {
      const filtered = prev.filter(h => h.id !== movie.id);
      const updated = [item, ...filtered].slice(0, 20);
      saveHistory(updated);
      return updated;
    });
  }, []);

  const getSavedProgress = useCallback((id: number): number => {
    const item = history.find(h => h.id === id);
    return item ? item.progress : 0;
  }, [history]);

  const clearHistory = useCallback(() => {
    setHistoryState([]);
    saveHistory([]);
  }, []);

  return { history, updateProgress, getSavedProgress, clearHistory };
}
