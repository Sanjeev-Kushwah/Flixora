"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Play, Plus, Check, Star, Clock, Calendar, Globe, Users,
  Film, Bookmark, Share2, ChevronRight
} from "lucide-react";
import Image from "next/image";
import type { Movie } from "@/types/movie";
import { getBackdropUrl, getImageUrl } from "@/lib/tmdb";
import { useMovieDetails, useSimilarMovies } from "@/hooks/useMovies";
import { useWatchlist } from "@/hooks/useWatchlist";
import { formatRuntime, formatDate, getGenreName, truncateText } from "@/lib/utils";
import MovieCard from "./MovieCard";

interface MovieModalProps {
  movie: Movie | null;
  onClose: () => void;
  onMovieClick?: (movie: Movie) => void;
  onWatchClick?: (movie: Movie) => void;
}

export default function MovieModal({ movie, onClose, onMovieClick, onWatchClick }: MovieModalProps) {
  const [showTrailer, setShowTrailer] = useState(false);
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const { data: details, isLoading } = useMovieDetails(movie?.id ?? null);
  const { data: similar } = useSimilarMovies(movie?.id ?? null);

  const movieData = details || movie;
  const inWatchlist = movie ? isInWatchlist(movie.id) : false;

  // Find trailer
  const trailer = details?.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube"
  ) || details?.videos?.results?.[0];

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  if (!movie) return null;

  const title = movieData?.title || movie.title || "Unknown";
  const genres = movieData?.genres?.map(g => g.name) || movie.genre_ids?.slice(0, 3).map(getGenreName) || [];
  const director = details?.credits?.crew?.find(c => c.job === "Director");
  const cast = details?.credits?.cast?.slice(0, 6) || [];
  const runtime = details?.runtime ? formatRuntime(details.runtime) : null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-backdrop"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} details`}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="modal-content w-full"
          style={{ maxWidth: "900px" }}
        >
          {/* Backdrop / Trailer */}
          <div className="relative aspect-video w-full rounded-t-2xl overflow-hidden bg-onyx-900">
            {showTrailer && trailer ? (
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&controls=1`}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
                title={`${title} trailer`}
              />
            ) : (
              <>
                <Image
                  src={getBackdropUrl(movieData?.backdrop_path || movie.backdrop_path, "w1280")}
                  alt={title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-black/30 to-transparent" />

                {/* Play trailer button */}
                {trailer && (
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    id="modal-play-trailer-btn"
                    onClick={() => setShowTrailer(true)}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 group"
                    aria-label="Play trailer"
                  >
                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-crimson-500/80 group-hover:border-crimson-400 transition-all duration-300 shadow-2xl">
                      <Play className="w-7 h-7 text-white fill-white ml-1" />
                    </div>
                    <span className="text-white/70 text-sm font-medium group-hover:text-white transition-colors">Play Trailer</span>
                  </motion.button>
                )}
              </>
            )}

            {/* Close button */}
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full glass border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-all z-10"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 space-y-6">
            {/* Title & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex-1">
                <h2 className="text-2xl md:text-3xl font-black text-white leading-tight mb-2">{title}</h2>
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/50">
                  {movieData?.vote_average && (
                    <span className="flex items-center gap-1 text-gold-400 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-gold-400" />
                      {movieData.vote_average.toFixed(1)} IMDb
                    </span>
                  )}
                  {runtime && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />{runtime}
                    </span>
                  )}
                  {(movieData?.release_date || movie.release_date) && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(movieData?.release_date || movie.release_date)}
                    </span>
                  )}
                  {movieData?.original_language && (
                    <span className="flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      {movieData.original_language.toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <motion.button
                  id="modal-watch-now-btn"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onWatchClick?.(movie)}
                  className="btn-primary py-2.5 px-5 text-sm"
                >
                  <Play className="w-4 h-4 fill-white" /> Watch Now
                </motion.button>
                <button
                  id={`modal-watchlist-btn-${movie.id}`}
                  onClick={() => toggleWatchlist(movie)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all border ${
                    inWatchlist ? "bg-gold-500/20 border-gold-500/50 text-gold-400" : "glass border-white/20 text-white/60 hover:text-white"
                  }`}
                  aria-label={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
                >
                  {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                <button
                  id="modal-share-btn"
                  className="w-10 h-10 rounded-lg glass border border-white/20 text-white/60 hover:text-white flex items-center justify-center transition-all"
                  aria-label="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Genres */}
            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {genres.map((g) => (
                  <span key={g} className="badge badge-glass text-xs">{g}</span>
                ))}
              </div>
            )}

            {/* Overview */}
            {movieData?.overview && (
              <p className="text-white/70 text-sm leading-relaxed">{movieData.overview}</p>
            )}

            {/* Director & Cast */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {director && (
                <div>
                  <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Film className="w-3 h-3" /> Director
                  </h4>
                  <p className="text-white/80 text-sm font-medium">{director.name}</p>
                </div>
              )}
              {cast.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Users className="w-3 h-3" /> Cast
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cast.map((c) => (
                      <span key={c.id} className="text-xs text-white/60 badge badge-glass">{c.name}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Similar Movies */}
            {similar && similar.length > 0 && (
              <div>
                <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-gradient-to-b from-gold-500 to-gold-700 inline-block" />
                  Similar Movies
                </h4>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                  {similar.slice(0, 6).map((m, i) => (
                    <div key={m.id} className="flex-shrink-0">
                      <MovieCard movie={m} onMovieClick={(clickedMovie) => { onMovieClick?.(clickedMovie); }} size="sm" index={i} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
