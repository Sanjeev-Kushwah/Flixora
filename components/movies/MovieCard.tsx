"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Play, Plus, Check, Clock, Calendar } from "lucide-react";
import Image from "next/image";
import type { Movie } from "@/types/movie";
import { getImageUrl } from "@/lib/tmdb";
import { formatYear, getGenreName, truncateText, formatRuntime } from "@/lib/utils";
import { useWatchlist } from "@/hooks/useWatchlist";

interface MovieCardProps {
  movie: Movie;
  onMovieClick?: (movie: Movie) => void;
  size?: "sm" | "md" | "lg";
  index?: number;
}

export default function MovieCard({ movie, onMovieClick, size = "md", index = 0 }: MovieCardProps) {
  const [imgError, setImgError] = useState(false);
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(movie.id);

  const widthClass = size === "sm" ? "w-[140px] md:w-[160px]" : size === "lg" ? "w-[220px] md:w-[240px]" : "w-[175px] md:w-[195px]";
  const title = movie.title || movie.name || "Unknown";
  const year = formatYear(movie.release_date || movie.first_air_date || "");
  const genre = movie.genre_ids?.[0] ? getGenreName(movie.genre_ids[0]) : "";
  const rating = movie.vote_average || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className={`movie-card flex-shrink-0 ${widthClass} group`}
      onClick={() => onMovieClick?.(movie)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onMovieClick?.(movie)}
      id={`movie-card-${movie.id}`}
      aria-label={`${title} - ${year}`}
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-onyx-900">
        {!imgError && movie.poster_path ? (
          <Image
            src={getImageUrl(movie.poster_path, "w342")}
            alt={title}
            fill
            sizes={size === "sm" ? "160px" : size === "lg" ? "240px" : "195px"}
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-onyx-800 to-onyx-900 gap-3">
            <div className="w-14 h-14 rounded-full glass flex items-center justify-center">
              <Play className="w-6 h-6 text-white/30" />
            </div>
            <p className="text-white/20 text-xs text-center px-3 font-medium">{title}</p>
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute top-2 left-2 z-10">
          <span className="badge badge-gold text-[11px] font-bold">
            <Star className="w-2.5 h-2.5 fill-gold-400" />
            {rating.toFixed(1)}
          </span>
        </div>

        {/* Genre Badge */}
        {genre && (
          <div className="absolute top-2 right-2 z-10">
            <span className="badge badge-glass text-[10px]">{genre}</span>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="movie-card-overlay rounded-xl" />

        {/* Hover Actions */}
        <div className="movie-card-actions z-20">
          <p className="text-white font-semibold text-sm leading-tight mb-2 line-clamp-2">{title}</p>
          <div className="flex items-center gap-1.5 text-white/50 text-xs mb-3">
            {year && <span className="flex items-center gap-0.5"><Calendar className="w-2.5 h-2.5" />{year}</span>}
            {movie.runtime && (
              <>
                <span>•</span>
                <span className="flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" />{formatRuntime(movie.runtime)}</span>
              </>
            )}
          </div>
          <div className="flex gap-2">
            <button
              id={`watch-btn-${movie.id}`}
              className="btn-primary text-[11px] py-1.5 px-3 flex-1 justify-center shadow-lg"
              onClick={(e) => { e.stopPropagation(); onMovieClick?.(movie); }}
              aria-label={`Watch ${title}`}
            >
              <Play className="w-3 h-3 fill-white" /> Watch
            </button>
            <button
              id={`watchlist-btn-${movie.id}`}
              onClick={(e) => { e.stopPropagation(); toggleWatchlist(movie); }}
              className={`w-8 h-7 rounded-lg flex items-center justify-center transition-all text-xs border ${inWatchlist
                ? "bg-gold-500/20 border-gold-500/50 text-gold-400"
                : "glass border-white/20 text-white/60 hover:text-white"
                }`}
              aria-label={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
            >
              {inWatchlist ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="p-2.5 space-y-1">
        <p className="text-white/90 text-sm font-semibold truncate leading-tight">{title}</p>
        <div className="flex items-center justify-between">
          <span className="text-white/40 text-xs">{year}</span>
          <span className="text-gold-400 text-xs font-medium flex items-center gap-0.5">
            <Star className="w-2.5 h-2.5 fill-gold-400" />{rating.toFixed(1)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
