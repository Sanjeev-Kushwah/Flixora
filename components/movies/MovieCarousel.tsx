"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";
import { SkeletonRow } from "@/components/ui/SkeletonCard";

interface MovieCarouselProps {
  title: string;
  subtitle?: string;
  movies: Movie[];
  isLoading?: boolean;
  onMovieClick?: (movie: Movie) => void;
  accentColor?: "gold" | "crimson";
}

export default function MovieCarousel({
  title,
  subtitle,
  movies,
  isLoading,
  onMovieClick,
  accentColor = "gold",
}: MovieCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === "right" ? amount : -amount, behavior: "smooth" });
    setTimeout(updateScrollButtons, 400);
  };

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX);
    setScrollStart(trackRef.current?.scrollLeft || 0);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    const dx = e.pageX - startX;
    trackRef.current.scrollLeft = scrollStart - dx;
  };

  const onMouseUp = () => setIsDragging(false);

  const accentClass = accentColor === "gold" ? "text-gold-400" : "text-crimson-400";
  const accentBg = accentColor === "gold" ? "from-gold-500 to-gold-700" : "from-crimson-500 to-crimson-700";

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-3">
          <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${accentBg}`} />
          <div>
            <h2 className={`text-xl md:text-2xl font-bold text-white`}>{title}</h2>
            {subtitle && <p className="text-white/40 text-sm mt-0.5">{subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            id={`carousel-left-${title.replace(/\s+/g, '-').toLowerCase()}`}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center transition-all ${
              canScrollLeft ? "text-white hover:border-gold-500/40 hover:text-gold-400" : "text-white/20 cursor-not-allowed"
            }`}
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>
          <motion.button
            id={`carousel-right-${title.replace(/\s+/g, '-').toLowerCase()}`}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center transition-all ${
              canScrollRight ? "text-white hover:border-gold-500/40 hover:text-gold-400" : "text-white/20 cursor-not-allowed"
            }`}
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Track */}
      {isLoading ? (
        <SkeletonRow />
      ) : (
        <div
          ref={trackRef}
          className="carousel-track gap-3 md:gap-4"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onScroll={updateScrollButtons}
          style={{ cursor: isDragging ? "grabbing" : "grab" }}
        >
          {movies.map((movie, i) => (
            <div key={movie.id} className="carousel-item">
              <MovieCard movie={movie} onMovieClick={onMovieClick} index={i} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
