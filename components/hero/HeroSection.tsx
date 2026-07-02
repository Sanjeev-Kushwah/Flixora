"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ChevronRight, Star, Flame, Clock } from "lucide-react";
import type { Movie } from "@/types/movie";
import { getBackdropUrl, getImageUrl } from "@/lib/tmdb";
import { formatYear } from "@/lib/utils";

interface HeroSectionProps {
  featuredMovie?: Movie;
  onWatchClick?: () => void;
  onBrowseClick?: () => void;
  onMovieClick?: (movie: Movie) => void;
}

const HERO_BADGES = [
  { icon: <Star className="w-3.5 h-3.5 text-gold-400" />, label: "Top Rated" },
  { icon: <Flame className="w-3.5 h-3.5 text-crimson-400" />, label: "Trending #1" },
  { icon: <Clock className="w-3.5 h-3.5 text-blue-400" />, label: "2h 49m" },
];

export default function HeroSection({ featuredMovie, onWatchClick, onBrowseClick, onMovieClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-end pb-24 overflow-hidden"
    >
      {/* Background Video / Image */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
      >
        {featuredMovie?.backdrop_path ? (
          <img
            src={getBackdropUrl(featuredMovie.backdrop_path)}
            alt={featuredMovie.title}
            className="w-full h-full object-cover scale-110"
          />
        ) : (
          /* Cinematic fallback gradient */
          <div className="w-full h-full animated-gradient-bg">
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(225,29,72,0.4) 0%, transparent 60%),
                                   radial-gradient(ellipse at 80% 50%, rgba(245,158,11,0.3) 0%, transparent 60%)`,
              }}
            />
          </div>
        )}
        {/* Cinematic overlays */}
        <div className="hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
      </motion.div>

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gold-500/10 rounded-full blur-[80px] animate-blob pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-crimson-500/10 rounded-full blur-[60px] animate-blob pointer-events-none" style={{ animationDelay: "3s" }} />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        style={{ y: textY, opacity }}
      >
        <div className="max-w-2xl">
          {/* Badges */}
          {featuredMovie && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap gap-2 mb-5"
            >
              {HERO_BADGES.map((badge, i) => (
                <span key={i} className="badge badge-glass flex items-center gap-1.5">
                  {badge.icon} {badge.label}
                </span>
              ))}
            </motion.div>
          )}

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-5"
          >
            {featuredMovie ? (
              <span className="text-white">{featuredMovie.title}</span>
            ) : (
              <>
                <span className="text-white">Unlimited Movies.</span>
                <br />
                <span className="gradient-text-gold glow-text-gold">Anytime.</span>{" "}
                <span className="gradient-text-crimson">Anywhere.</span>
              </>
            )}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
            className="text-lg sm:text-xl text-white/70 leading-relaxed mb-8 max-w-lg"
          >
            {featuredMovie?.overview
              ? featuredMovie.overview.length > 160
                ? featuredMovie.overview.substring(0, 160) + "..."
                : featuredMovie.overview
              : "Watch thousands of blockbuster movies and TV shows in stunning HD and 4K. Stream anywhere, anytime."}
          </motion.p>

          {/* Movie Meta */}
          {featuredMovie && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex items-center gap-4 mb-8 text-sm text-white/60"
            >
              <span className="flex items-center gap-1 text-gold-400 font-semibold">
                <Star className="w-3.5 h-3.5 fill-gold-400" />
                {featuredMovie.vote_average.toFixed(1)}
              </span>
              <span>•</span>
              <span>{formatYear(featuredMovie.release_date)}</span>
              <span>•</span>
              <span>{featuredMovie.media_type === "tv" ? "TV Show" : "Movie"}</span>
            </motion.div>
          )}

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
            className="flex flex-wrap gap-3 sm:gap-4"
          >
            <motion.button
              id="hero-watch-now-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={featuredMovie ? () => onMovieClick?.(featuredMovie) : onWatchClick}
              className="btn-primary text-base py-3.5 px-7 shadow-2xl"
            >
              <Play className="w-5 h-5 fill-white" />
              Watch Now
            </motion.button>
            <motion.button
              id="hero-browse-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBrowseClick}
              className="btn-secondary text-base py-3.5 px-7"
            >
              Browse Movies
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-gold-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
