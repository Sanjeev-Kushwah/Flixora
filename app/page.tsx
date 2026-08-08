"use client";

import { useState, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CinematicHero from "@/components/hero/CinematicHero";
import MovieCarousel from "@/components/movies/MovieCarousel";
import PremiumCarousel from "@/components/movies/PremiumCarousel";
import MovieModal from "@/components/movies/MovieModal";
import VideoPlayer from "@/components/player/VideoPlayer";
import FeaturesSection from "@/components/sections/FeaturesSection";
import StatsSection from "@/components/sections/StatsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection from "@/components/sections/PricingSection";
import {
  useTrending,
  useTopRated,
  useNowPlaying,
  useActionMovies,
  useHorrorMovies,
  useComedyMovies,
  useSciFiMovies,
  useRomanceMovies,
  useAnimeMovies,
  useBollywoodMovies,
  useIndianMovies,
  useRecommendedMovies,
} from "@/hooks/useMovies";
import type { Movie } from "@/types/movie";
import { Flame, Star, Sparkles, Sword, Ghost, Laugh, Rocket, Heart, Palette } from "lucide-react";

const CATEGORIES = [
  { key: "trending", label: "🔥 Trending Now", subtitle: "What everyone's watching", color: "crimson" as const },
  { key: "new_releases", label: "✨ New Releases", subtitle: "Just added this week", color: "gold" as const },
  { key: "top_rated", label: "⭐ Top Rated", subtitle: "Critics' favorites", color: "gold" as const },
  { key: "action", label: "⚔️ Action", subtitle: "High-octane thrills", color: "crimson" as const },
  { key: "horror", label: "👻 Horror", subtitle: "If you dare", color: "crimson" as const },
  { key: "comedy", label: "😂 Comedy", subtitle: "Laugh out loud", color: "gold" as const },
  { key: "sci_fi", label: "🚀 Sci-Fi", subtitle: "Beyond imagination", color: "gold" as const },
  { key: "romance", label: "💕 Romance", subtitle: "Love stories", color: "crimson" as const },
  { key: "anime", label: "🎨 Anime", subtitle: "Animation & anime", color: "gold" as const },
];

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [watchingMovie, setWatchingMovie] = useState<Movie | null>(null);
  const moviesRef = useRef<HTMLDivElement>(null);

  // Fetch all categories
  const { data: trending, isLoading: trendingLoading } = useTrending();
  const { data: nowPlaying, isLoading: nowPlayingLoading } = useNowPlaying();
  const { data: topRated, isLoading: topRatedLoading } = useTopRated();
  const { data: action, isLoading: actionLoading } = useActionMovies();
  const { data: horror, isLoading: horrorLoading } = useHorrorMovies();
  const { data: comedy, isLoading: comedyLoading } = useComedyMovies();
  const { data: sciFi, isLoading: sciFiLoading } = useSciFiMovies();
  const { data: romance, isLoading: romanceLoading } = useRomanceMovies();
  const { data: anime, isLoading: animeLoading } = useAnimeMovies();
  const { data: bollywood, isLoading: bollywoodLoading } = useBollywoodMovies();
  const { data: indian, isLoading: indianLoading } = useIndianMovies();

  const featuredMovie = trending?.[0];

  // Fetch recommended movies based on featured movie
  const { data: recommendedMovies = [], isLoading: recommendedLoading } = useRecommendedMovies(featuredMovie?.id || null);

  const handleMovieClick = useCallback((movie: Movie) => {
    setSelectedMovie(movie);
  }, []);

  const handleWatch = useCallback((movie: Movie) => {
    setWatchingMovie(movie);
    setSelectedMovie(null);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedMovie(null);
  }, []);

  const handleClosePlayer = useCallback(() => {
    setWatchingMovie(null);
  }, []);

  const scrollToMovies = () => {
    moviesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const carousels = [
    { label: "🎬 Bollywood Hits", subtitle: "Hindi cinema favorites", movies: bollywood?.results || [], loading: bollywoodLoading, color: "crimson" as const },
    { label: "🇮🇳 Indian Cinema", subtitle: "Homegrown blockbusters and classics", movies: indian?.results || [], loading: indianLoading, color: "gold" as const },
    { label: "🔥 Trending Now", subtitle: "What everyone's watching", movies: trending || [], loading: trendingLoading, color: "crimson" as const },
    { label: "✨ New Releases", subtitle: "Just added this week", movies: nowPlaying?.results || [], loading: nowPlayingLoading, color: "gold" as const },
    { label: "⭐ Top Rated", subtitle: "Critics' all-time favorites", movies: topRated?.results || [], loading: topRatedLoading, color: "gold" as const },
    { label: "⚔️ Action", subtitle: "High-octane thrills", movies: action?.results || [], loading: actionLoading, color: "crimson" as const },
    { label: "👻 Horror", subtitle: "If you dare to watch", movies: horror?.results || [], loading: horrorLoading, color: "crimson" as const },
    { label: "😂 Comedy", subtitle: "Laugh out loud", movies: comedy?.results || [], loading: comedyLoading, color: "gold" as const },
    { label: "🚀 Sci-Fi", subtitle: "Beyond imagination", movies: sciFi?.results || [], loading: sciFiLoading, color: "gold" as const },
    { label: "💕 Romance", subtitle: "Love stories for every mood", movies: romance?.results || [], loading: romanceLoading, color: "crimson" as const },
    { label: "🎨 Anime", subtitle: "Animation & anime", movies: anime?.results || [], loading: animeLoading, color: "gold" as const },
  ];

  return (
    <main className="min-h-screen bg-onyx-950 overflow-x-hidden">
      {/* Navbar */}
      <Navbar onMovieClick={handleMovieClick} />

      {/* Cinematic Hero */}
      <CinematicHero
        movies={trending || []}
        isLoading={trendingLoading}
        onWatchClick={handleWatch}
        onMoreInfoClick={handleMovieClick}
        onBrowseClick={scrollToMovies}
      />

      {/* ── Premium Recommended Carousel ── */}
      <div className="relative bg-onyx-950">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <PremiumCarousel
              title="✨ Recommended For You"
              subtitle="Curated selection based on your interests"
              movies={recommendedMovies.length > 0 ? recommendedMovies : (trending || [])}
              isLoading={recommendedLoading}
              onMovieClick={handleMovieClick}
              autoSlideInterval={10000}
              transitionDuration={700}
              accentColor="gold"
            />
          </motion.div>
        </div>
      </div>

      {/* ── Movie Carousels ── */}
      <div ref={moviesRef} id="movies" className="relative bg-onyx-950">
        {/* Subtle top gradient */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-onyx-950 to-transparent pointer-events-none z-10" />

        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-14">
          {carousels.map((carousel) => (
            <motion.div
              key={carousel.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <MovieCarousel
                title={carousel.label}
                subtitle={carousel.subtitle}
                movies={carousel.movies}
                isLoading={carousel.loading}
                onMovieClick={handleMovieClick}
                accentColor={carousel.color}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Features ── */}
      <div className="gradient-divider mx-4 sm:mx-8" />
      <FeaturesSection />

      {/* ── Stats ── */}
      <div className="gradient-divider mx-4 sm:mx-8" />
      <StatsSection />

      {/* ── Testimonials ── */}
      <div className="gradient-divider mx-4 sm:mx-8" />
      <TestimonialsSection />

      {/* ── Pricing ── */}
      <div className="gradient-divider mx-4 sm:mx-8" />
      <PricingSection />

      {/* ── CTA Banner ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-crimson-900/30 via-onyx-950 to-gold-900/20 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.08) 0%, transparent 70%)" }}
        />
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 badge badge-crimson mb-5">
              🎬 Start Watching Today
            </div>
            <h2 className="section-heading text-white mb-5 max-w-2xl mx-auto">
              Ready for cinema-quality streaming?{" "}
              <span className="gradient-text-gold">Start your free trial.</span>
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-lg mx-auto">
              Join 50 million+ users and experience movies the way they were meant to be seen.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.a
                href="#pricing"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                id="cta-start-trial-btn"
                className="btn-gold text-base py-4 px-8 shadow-2xl"
              >
                Start Free Trial
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                id="cta-browse-btn"
                onClick={scrollToMovies}
                className="btn-secondary text-base py-4 px-8"
              >
                Browse Movies
              </motion.button>
            </div>
            <p className="text-white/25 text-sm mt-5">No credit card required. Cancel anytime.</p>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Movie Modal ── */}
      <AnimatePresence>
        {selectedMovie && (
          <MovieModal
            movie={selectedMovie}
            onClose={handleCloseModal}
            onMovieClick={handleMovieClick}
            onWatchClick={handleWatch}
          />
        )}
      </AnimatePresence>

      {/* ── Video Player ── */}
      <AnimatePresence>
        {watchingMovie && (
          <VideoPlayer
            movie={watchingMovie}
            onClose={handleClosePlayer}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
