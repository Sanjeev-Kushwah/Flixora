"use client";

import { useRef, useState, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Play, ChevronLeft, ChevronRight, Info, Star, Clock, Film } from "lucide-react";
import Image from "next/image";
import type { Movie } from "@/types/movie";
import { getBackdropUrl, getImageUrl } from "@/lib/tmdb";
import { formatYear, getGenreName, formatRuntime } from "@/lib/utils";

interface CinematicHeroProps {
    movies?: Movie[];
    isLoading?: boolean;
    onWatchClick?: (movie: Movie) => void;
    onMoreInfoClick?: (movie: Movie) => void;
    onBrowseClick?: () => void;
}

const HERO_DURATION = 10000; // 10 seconds per movie
const KEN_BURNS_DURATION = HERO_DURATION + 2000; // Slightly longer for continuous effect

export default function CinematicHero({
    movies = [],
    isLoading = false,
    onWatchClick,
    onMoreInfoClick,
    onBrowseClick,
}: CinematicHeroProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const autoPlayTimerRef = useRef<NodeJS.Timeout>();
    const progressIntervalRef = useRef<NodeJS.Timeout>();
    const containerRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);
    const [direction, setDirection] = useState<"left" | "right">("right");

    const displayedMovies = useMemo(
        () => (movies.length > 0 ? movies : []),
        [movies]
    );

    const currentMovie = displayedMovies[currentIndex] || null;
    const nextMovie = displayedMovies[(currentIndex + 1) % displayedMovies.length] || null;
    const previewMovies = useMemo(
        () =>
            displayedMovies
                .map((_, i) => i)
                .slice(currentIndex, currentIndex + 6)
                .map((i) => displayedMovies[i % displayedMovies.length]),
        [currentIndex, displayedMovies]
    );

    // Auto-play functionality
    useEffect(() => {
        if (!isAutoPlaying || displayedMovies.length === 0) return;

        autoPlayTimerRef.current = setInterval(() => {
            setDirection("right");
            setCurrentIndex((prev) => (prev + 1) % displayedMovies.length);
            setProgress(0);
        }, HERO_DURATION);

        return () => {
            if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
        };
    }, [isAutoPlaying, displayedMovies.length]);

    // Progress bar functionality
    useEffect(() => {
        if (!isAutoPlaying || displayedMovies.length === 0) return;

        progressIntervalRef.current = setInterval(() => {
            setProgress((prev) => {
                const newProgress = prev + 1.667; // 100 / 60 for smooth updates
                return newProgress >= 100 ? 100 : newProgress;
            });
        }, 100);

        return () => {
            if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
        };
    }, [isAutoPlaying, displayedMovies.length]);

    const handlePrevious = useCallback(() => {
        setDirection("left");
        setCurrentIndex((prev) =>
            prev === 0 ? displayedMovies.length - 1 : prev - 1
        );
        setProgress(0);
        resetAutoPlay();
    }, [displayedMovies.length]);

    const handleNext = useCallback(() => {
        setDirection("right");
        setCurrentIndex((prev) => (prev + 1) % displayedMovies.length);
        setProgress(0);
        resetAutoPlay();
    }, [displayedMovies.length]);

    const handleDotClick = useCallback(
        (index: number) => {
            setDirection(index > currentIndex ? "right" : "left");
            setCurrentIndex(index);
            setProgress(0);
            resetAutoPlay();
        },
        [currentIndex]
    );

    const resetAutoPlay = () => {
        setIsAutoPlaying(false);
        if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
        if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
        setProgress(0);
        setIsAutoPlaying(true);
    };

    const handleMouseEnter = () => {
        setIsAutoPlaying(false);
        if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
        if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };

    const handleMouseLeave = () => {
        setIsAutoPlaying(true);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        setTouchEnd(e.changedTouches[0].clientX);
        handleSwipe();
    };

    const handleSwipe = useCallback(() => {
        if (touchStart === 0 || touchEnd === 0) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > 50;
        const isRightSwipe = distance < -50;

        if (isLeftSwipe) {
            handleNext();
        } else if (isRightSwipe) {
            handlePrevious();
        }

        setTouchStart(0);
        setTouchEnd(0);
    }, [touchStart, touchEnd, handleNext, handlePrevious]);

    if (isLoading || displayedMovies.length === 0) {
        return (
            <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-onyx-900 to-onyx-950 overflow-hidden">
                <div className="text-center z-10">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="inline-block mb-4"
                    >
                        <Film className="w-12 h-12 text-gold-400" />
                    </motion.div>
                    <p className="text-white/50">Loading cinematic experience...</p>
                </div>
            </section>
        );
    }

    return (
        <>
            {/* Main Hero Section */}
            <section
                ref={containerRef}
                id="hero"
                className="relative min-h-screen overflow-hidden"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {/* Background with Ken Burns Effect */}
                <AnimatePresence mode="wait">
                    {currentMovie && (
                        <motion.div
                            key={`bg-${currentIndex}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0"
                        >
                            {/* Ken Burns Zoom Effect */}
                            <motion.div
                                className="absolute inset-0 overflow-hidden"
                                animate={{
                                    scale: [1, 1.15],
                                }}
                                transition={{
                                    duration: KEN_BURNS_DURATION / 1000,
                                    ease: "linear",
                                }}
                            >
                                {currentMovie.backdrop_path ? (
                                    <Image
                                        src={getBackdropUrl(currentMovie.backdrop_path, "original")}
                                        alt={currentMovie.title || ""}
                                        fill
                                        className="object-cover"
                                        priority
                                        sizes="100vw"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-onyx-800 via-onyx-900 to-onyx-950" />
                                )}
                            </motion.div>

                            {/* Multi-layer gradient overlay for cinematic look */}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/40" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/98 via-black/40 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-onyx-950/95" />
                            {/* Enhanced gradient for content area - lower portion */}
                            <div className="absolute bottom-0 left-0 right-0 h-3/5 bg-gradient-to-t from-black/95 via-black/70 to-transparent" />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Preload next movie in background */}
                {nextMovie?.backdrop_path && (
                    <div className="absolute inset-0 opacity-0 pointer-events-none">
                        <Image
                            src={getBackdropUrl(nextMovie.backdrop_path, "original")}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="100vw"
                        />
                    </div>
                )}

                {/* Floating accent orbs */}
                <div className="absolute top-1/4 -right-32 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none animate-blob" />
                <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-crimson-500/10 rounded-full blur-3xl pointer-events-none animate-blob" style={{ animationDelay: "3s" }} />

                {/* Content Container - Positioned at lower-left (40-55% from top) */}
                <div className="absolute z-10 left-0 right-0 top-[40%] md:top-[50%] px-4 sm:px-6 lg:px-20 py-0">
                    <div className="max-w-3xl">
                        <AnimatePresence mode="wait">
                            {currentMovie && (
                                <motion.div
                                    key={`content-${currentIndex}`}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -30 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="space-y-6 max-w-2xl"
                                >
                                    {/* Tagline Badge */}
                                    {currentMovie.tagline && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
                                            className="inline-block"
                                        >
                                            <span className="badge badge-gold text-sm font-semibold">
                                                {currentMovie.tagline.substring(0, 60)}
                                            </span>
                                        </motion.div>
                                    )}

                                    {/* Movie Title */}
                                    <motion.h1
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
                                        className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-[1.05] tracking-tighter"
                                    >
                                        {currentMovie.title || currentMovie.name}
                                    </motion.h1>

                                    {/* Genres */}
                                    {currentMovie.genre_ids && currentMovie.genre_ids.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                                            className="flex flex-wrap gap-2"
                                        >
                                            {currentMovie.genre_ids.slice(0, 3).map((genreId) => (
                                                <span
                                                    key={genreId}
                                                    className="badge badge-glass text-xs font-medium"
                                                >
                                                    {getGenreName(genreId)}
                                                </span>
                                            ))}
                                        </motion.div>
                                    )}

                                    {/* Movie Stats */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
                                        className="flex flex-wrap items-center gap-4 text-sm text-white/70"
                                    >
                                        {currentMovie.vote_average && (
                                            <span className="flex items-center gap-2">
                                                <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
                                                <span className="text-gold-400 font-semibold">
                                                    {currentMovie.vote_average.toFixed(1)}/10
                                                </span>
                                            </span>
                                        )}

                                        {currentMovie.release_date && (
                                            <>
                                                <span>•</span>
                                                <span>{formatYear(currentMovie.release_date)}</span>
                                            </>
                                        )}

                                        {currentMovie.runtime && (
                                            <>
                                                <span>•</span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    {formatRuntime(currentMovie.runtime)}
                                                </span>
                                            </>
                                        )}
                                    </motion.div>

                                    {/* Description */}
                                    <motion.p
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                                        className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl line-clamp-3"
                                    >
                                        {currentMovie.overview}
                                    </motion.p>

                                    {/* CTA Buttons */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
                                        className="flex flex-wrap gap-3 pt-2"
                                    >
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => currentMovie && onWatchClick?.(currentMovie)}
                                            className="btn-primary flex items-center gap-2 text-base px-8 py-4 shadow-2xl"
                                        >
                                            <Play className="w-5 h-5 fill-white" />
                                            Watch Now
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => currentMovie && onMoreInfoClick?.(currentMovie)}
                                            className="btn-secondary flex items-center gap-2 text-base px-8 py-4"
                                        >
                                            <Info className="w-5 h-5" />
                                            More Info
                                        </motion.button>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Floating Recommendation Card - Top Right */}
                {nextMovie && (
                    <motion.div
                        initial={{ opacity: 0, y: -30, x: 30 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                        className="absolute top-16 sm:top-20 md:top-24 right-4 sm:right-8 lg:right-12 z-30 w-full max-w-xs"
                    >
                        {/* Card Container */}
                        <motion.div
                            animate={{ y: [-4, 4, -4] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="group"
                        >
                            <div className="glass rounded-2xl overflow-hidden border border-white/10 backdrop-blur-xl bg-white/5 hover:bg-white/10 transition-all duration-300 shadow-2xl hover:shadow-gold-500/20 p-4 sm:p-5">
                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl bg-gradient-to-br from-gold-500/20 via-transparent to-transparent blur-2xl" />

                                {/* Card Content */}
                                <div className="relative z-10">
                                    {/* Coming Next Label */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.7, duration: 0.5 }}
                                        className="flex items-center gap-2 mb-3"
                                    >
                                        <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">Coming Next</span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                                    </motion.div>

                                    {/* Movie Image Thumbnail */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.8, duration: 0.6 }}
                                        className="relative aspect-[2/3] rounded-lg overflow-hidden mb-3 border border-white/10 group/img"
                                    >
                                        {nextMovie.poster_path ? (
                                            <Image
                                                src={getImageUrl(nextMovie.poster_path, "w342")}
                                                alt={nextMovie.title || nextMovie.name || ""}
                                                fill
                                                className="object-cover group-hover/img:scale-110 transition-transform duration-500"
                                                sizes="(max-width: 640px) 100px, 140px"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-onyx-700 to-onyx-900 flex items-center justify-center">
                                                <Film className="w-6 h-6 text-white/20" />
                                            </div>
                                        )}
                                        {/* Overlay gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    </motion.div>

                                    {/* Movie Title */}
                                    <motion.h3
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.85, duration: 0.5 }}
                                        className="text-base sm:text-lg font-bold text-white leading-tight line-clamp-2 mb-2"
                                    >
                                        {nextMovie.title || nextMovie.name}
                                    </motion.h3>

                                    {/* Rating & Year */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.9, duration: 0.5 }}
                                        className="flex items-center gap-2 text-xs text-white/60 mb-3"
                                    >
                                        {nextMovie.vote_average && (
                                            <span className="flex items-center gap-1">
                                                <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                                                <span className="text-gold-400 font-semibold">{nextMovie.vote_average.toFixed(1)}</span>
                                            </span>
                                        )}
                                        {nextMovie.release_date && (
                                            <>
                                                <span>•</span>
                                                <span>{formatYear(nextMovie.release_date)}</span>
                                            </>
                                        )}
                                    </motion.div>

                                    {/* Quick Action Button */}
                                    <motion.button
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.95, duration: 0.5 }}
                                        onClick={() => nextMovie && handleDotClick((currentIndex + 1) % displayedMovies.length)}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-full btn-primary flex items-center justify-center gap-2 text-sm py-2 mt-2"
                                    >
                                        <ChevronRight className="w-4 h-4" />
                                        <span>View Next</span>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Navigation Controls - Top Right */}
                <div className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-8 z-20 flex flex-col gap-4">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handlePrevious}
                        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                        aria-label="Previous"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleNext}
                        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                        aria-label="Next"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </motion.button>
                </div>

                {/* Progress Bar */}
                <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: progress / 100 }}
                    transition={{ type: "linear" }}
                    style={{ originX: 0 }}
                >
                    <div className="w-full h-full bg-gradient-to-r from-gold-400 to-gold-600" />
                </motion.div>

                {/* Pagination Dots - Bottom Left */}
                <div className="absolute bottom-8 left-8 z-20 flex gap-2">
                    {displayedMovies.map((_, index) => (
                        <motion.button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className="relative"
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {index === currentIndex ? (
                                <motion.div
                                    layoutId="activeDot"
                                    className="w-3 h-3 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 shadow-lg"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            ) : (
                                <div className="w-3 h-3 rounded-full bg-white/40 hover:bg-white/60 transition-colors" />
                            )}
                        </motion.button>
                    ))}
                </div>
            </section>

            {/* Movie Preview Carousel */}
            {displayedMovies.length > 1 && (
                <section className="relative bg-gradient-to-b from-onyx-950 to-onyx-950/95 py-12">
                    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-xl font-bold text-white mb-6 flex items-center gap-3"
                        >
                            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-gold-500 to-gold-700" />
                            Coming Next
                        </motion.h2>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                            {previewMovies.map((movie, index) => (
                                <motion.button
                                    key={`${currentIndex}-preview-${index}`}
                                    onClick={() => handleDotClick((currentIndex + index) % displayedMovies.length)}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`relative aspect-[2/3] rounded-lg overflow-hidden group transition-all ${(currentIndex + index) % displayedMovies.length === currentIndex
                                        ? "ring-2 ring-gold-400"
                                        : ""
                                        }`}
                                >
                                    {movie.poster_path ? (
                                        <Image
                                            src={getImageUrl(movie.poster_path, "w342")}
                                            alt={movie.title || movie.name || ""}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                                            sizes="200px"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-onyx-700 to-onyx-900 flex items-center justify-center">
                                            <Film className="w-8 h-8 text-white/20" />
                                        </div>
                                    )}

                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                        <Play className="w-8 h-8 text-white fill-white" />
                                    </div>

                                    {/* Rating Badge */}
                                    {movie.vote_average && (
                                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-gold-400">
                                            ★ {movie.vote_average.toFixed(1)}
                                        </div>
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
