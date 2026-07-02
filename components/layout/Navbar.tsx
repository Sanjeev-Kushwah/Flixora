"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Bell, User, Bookmark, Menu, X, Film,
  ChevronDown, Mic, TrendingUp, Clock, Zap
} from "lucide-react";
import { useSearch } from "@/hooks/useMovies";
import { getImageUrl } from "@/lib/tmdb";
import { formatYear } from "@/lib/utils";
import type { Movie } from "@/types/movie";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Movies", href: "#movies" },
  { label: "TV Shows", href: "#movies" },
  { label: "Trending", href: "#movies" },
  { label: "My List", href: "#watchlist" },
];

const TRENDING_SEARCHES = [
  "Interstellar", "Dune", "Oppenheimer", "The Dark Knight",
  "Avengers", "Inception", "Parasite", "John Wick"
];

interface NavbarProps {
  onMovieClick?: (movie: Movie) => void;
}

export default function Navbar({ onMovieClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const searchRef = useRef<HTMLInputElement>(null);
  const { data: searchResults, isLoading: isSearching } = useSearch(searchQuery);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  const handleVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Voice search not supported in this browser.");
      return;
    }
    const SR = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.start();
    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setSearchQuery(transcript);
    };
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-dark border-b border-white/5"
            : "bg-gradient-to-b from-black/60 to-transparent"
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-crimson-500 to-gold-500 flex items-center justify-center shadow-lg">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight">
                <span className="gradient-text-gold">Flix</span>
                <span className="text-white">ora</span>
              </span>
            </motion.a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Search Toggle */}
              <motion.button
                id="nav-search-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Open search"
              >
                <Search className="w-4 h-4" />
              </motion.button>

              {/* Notifications */}
              <motion.button
                id="nav-notifications-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/70 hover:text-white transition-colors relative"
                onClick={() => setNotifications(0)}
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {notifications > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-crimson-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </motion.button>

              {/* Watchlist */}
              <motion.button
                id="nav-watchlist-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full glass hidden md:flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Watchlist"
              >
                <Bookmark className="w-4 h-4" />
              </motion.button>

              {/* User Avatar */}
              <motion.button
                id="nav-user-btn"
                whileHover={{ scale: 1.05 }}
                className="w-9 h-9 rounded-full overflow-hidden border-2 border-gold-500/50 hover:border-gold-500 transition-colors"
                aria-label="User profile"
              >
                <div className="w-full h-full bg-gradient-to-br from-gold-600 to-crimson-600 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              </motion.button>

              {/* CTA */}
              <a
                href="#pricing"
                className="hidden sm:flex btn-primary text-sm py-2 px-5"
              >
                <Zap className="w-3.5 h-3.5" />
                Subscribe
              </a>

              {/* Mobile Menu */}
              <button
                id="nav-mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden w-9 h-9 rounded-full glass flex items-center justify-center text-white/70"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-dark border-t border-white/5 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-white/80 hover:text-white py-2 font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a href="#pricing" className="btn-primary text-sm py-2.5 w-full justify-center mt-2">
                  <Zap className="w-3.5 h-3.5" /> Subscribe Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl"
            onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
          >
            <div className="max-w-2xl mx-auto pt-24 px-4">
              {/* Search Input */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="relative"
              >
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  ref={searchRef}
                  id="search-overlay-input"
                  type="text"
                  placeholder="Search movies, shows, actors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-14 text-white text-lg placeholder:text-white/30 outline-none focus:border-gold-500/50 focus:bg-white/8 transition-all"
                />
                <button
                  id="voice-search-btn"
                  onClick={handleVoiceSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-gold-500 transition-colors"
                  aria-label="Voice search"
                >
                  <Mic className="w-5 h-5" />
                </button>
              </motion.div>

              {/* Results or Trending */}
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-6"
              >
                {searchQuery.length < 2 ? (
                  <div>
                    <div className="flex items-center gap-2 text-white/40 text-sm font-medium mb-3">
                      <TrendingUp className="w-4 h-4" />
                      Trending Searches
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {TRENDING_SEARCHES.map((s) => (
                        <button
                          key={s}
                          id={`trending-search-${s.toLowerCase().replace(/\s+/g, '-')}`}
                          onClick={() => setSearchQuery(s)}
                          className="px-4 py-2 rounded-full glass border border-white/10 text-sm text-white/70 hover:text-white hover:border-gold-500/30 transition-all"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    {isSearching ? (
                      <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex gap-3 p-3 rounded-xl shimmer-bg" />
                        ))}
                      </div>
                    ) : searchResults?.results?.length ? (
                      <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                        {searchResults.results.slice(0, 8).map((movie) => (
                          <motion.button
                            key={movie.id}
                            id={`search-result-${movie.id}`}
                            whileHover={{ x: 4 }}
                            onClick={() => {
                              onMovieClick?.(movie);
                              setSearchOpen(false);
                              setSearchQuery("");
                            }}
                            className="w-full flex items-center gap-4 p-3 rounded-xl glass hover:bg-white/8 transition-all text-left"
                          >
                            <div className="w-10 h-14 rounded-lg overflow-hidden bg-onyx-800 flex-shrink-0">
                              {movie.poster_path ? (
                                <img
                                  src={getImageUrl(movie.poster_path, "w92")}
                                  alt={movie.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Film className="w-4 h-4 text-white/30" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-white font-medium truncate">{movie.title || movie.name}</p>
                              <p className="text-white/40 text-sm">
                                {formatYear(movie.release_date || movie.first_air_date || "")} • ⭐ {movie.vote_average.toFixed(1)}
                              </p>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-white/40 text-center py-8">No results found for "{searchQuery}"</p>
                    )}
                  </div>
                )}
              </motion.div>

              <button
                onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                className="mt-6 text-white/40 hover:text-white text-sm flex items-center gap-2 mx-auto transition-colors"
              >
                <X className="w-4 h-4" /> Press ESC to close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
