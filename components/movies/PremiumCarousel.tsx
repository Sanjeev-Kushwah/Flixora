"use client";

import { useRef, useState, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import type { Movie } from "@/types/movie";
import { getImageUrl } from "@/lib/tmdb";
import MovieCard from "./MovieCard";

interface PremiumCarouselProps {
    title: string;
    subtitle?: string;
    movies: Movie[];
    isLoading?: boolean;
    onMovieClick?: (movie: Movie) => void;
    autoSlideInterval?: number; // in milliseconds
    transitionDuration?: number; // in milliseconds
    accentColor?: "gold" | "crimson";
}

const PRELOAD_COUNT = 2; // Preload next N slides

export default function PremiumCarousel({
    title,
    subtitle,
    movies,
    isLoading = false,
    onMovieClick,
    autoSlideInterval = 10000,
    transitionDuration = 700,
    accentColor = "gold",
}: PremiumCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const autoPlayTimerRef = useRef<NodeJS.Timeout>();
    const carouselRef = useRef<HTMLDivElement>(null);
    const [direction, setDirection] = useState<"left" | "right" | "none">("none");

    const totalSlides = movies.length;
    const visibleIndices = useMemo(
        () => [
            (currentIndex - 1 + totalSlides) % totalSlides,
            currentIndex,
            (currentIndex + 1) % totalSlides,
        ],
        [currentIndex, totalSlides]
    );

    // Get the movies to display in the carousel
    const displayedMovies = useMemo(
        () => movies.filter((_, i) => visibleIndices.includes(i)),
        [movies, visibleIndices]
    );

    const currentMovie = movies[currentIndex];

    // Auto-play functionality
    useEffect(() => {
        if (!isAutoPlaying || totalSlides === 0) return;

        autoPlayTimerRef.current = setInterval(() => {
            setDirection("right");
            setCurrentIndex((prev) => (prev + 1) % totalSlides);
        }, autoSlideInterval);

        return () => {
            if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
        };
    }, [isAutoPlaying, autoSlideInterval, totalSlides]);

    const handlePrevious = useCallback(() => {
        setDirection("left");
        setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
        resetAutoPlay();
    }, [totalSlides]);

    const handleNext = useCallback(() => {
        setDirection("right");
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
        resetAutoPlay();
    }, [totalSlides]);

    const handleDotClick = useCallback(
        (index: number) => {
            setDirection(index > currentIndex ? "right" : "left");
            setCurrentIndex(index);
            resetAutoPlay();
        },
        [currentIndex]
    );

    const resetAutoPlay = () => {
        setIsAutoPlaying(false);
        if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
        setIsAutoPlaying(true);
    };

    const handleMouseEnter = () => {
        setIsAutoPlaying(false);
        if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };

    const handleMouseLeave = () => {
        setIsAutoPlaying(true);
    };

    // Touch/swipe handling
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

    const accentClass = accentColor === "gold" ? "text-gold-400" : "text-crimson-400";
    const accentBg = accentColor === "gold" ? "from-gold-500 to-gold-700" : "from-crimson-500 to-crimson-700";
    const accentBorder = accentColor === "gold" ? "border-gold-500/60" : "border-crimson-500/60";
    const accentBg2 = accentColor === "gold" ? "bg-gold-500/20" : "bg-crimson-500/20";

    if (isLoading || totalSlides === 0) {
        return (
            <div className="w-full">
                <div className="flex items-center justify-between mb-6 px-1">
                    <div className="flex items-center gap-3">
                        <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${accentBg}`} />
                        <div>
                            <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
                            {subtitle && <p className="text-white/40 text-sm mt-0.5">{subtitle}</p>}
                        </div>
                    </div>
                </div>
                <div className="w-full h-80 md:h-96 rounded-2xl bg-gradient-to-br from-onyx-800 to-onyx-900 animate-pulse" />
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 px-1">
                <div className="flex items-center gap-3">
                    <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${accentBg}`} />
                    <div>
                        <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
                        {subtitle && <p className="text-white/40 text-sm mt-0.5">{subtitle}</p>}
                    </div>
                </div>

                {/* Navigation Arrows */}
                <div className="flex items-center gap-2 z-20">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={handlePrevious}
                        className={`w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center transition-all hover:border-white/30 hover:bg-white/5 active:scale-95`}
                        aria-label="Previous slide"
                    >
                        <ChevronLeft className="w-5 h-5 text-white" />
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={handleNext}
                        className={`w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center transition-all hover:border-white/30 hover:bg-white/5 active:scale-95`}
                        aria-label="Next slide"
                    >
                        <ChevronRight className="w-5 h-5 text-white" />
                    </motion.button>
                </div>
            </div>

            {/* Carousel Container */}
            <div
                ref={carouselRef}
                className="relative w-full rounded-2xl overflow-hidden"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {/* Slides */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            opacity: { duration: 0.4 },
                        }}
                        className="w-full"
                    >
                        <div className="relative w-full h-96 md:h-[500px] lg:h-[600px]">
                            {/* Background Image */}
                            {currentMovie?.backdrop_path ? (
                                <Image
                                    src={getImageUrl(currentMovie.backdrop_path, "original")}
                                    alt={currentMovie.title || currentMovie.name || ""}
                                    fill
                                    className="object-cover"
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1440px"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-onyx-800 to-onyx-900" />
                            )}

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-onyx-950 via-onyx-950/50 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-r from-onyx-950 via-transparent to-transparent" />

                            {/* Content Container */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="absolute inset-0 flex flex-col justify-center items-start p-6 md:p-10 lg:p-16 max-w-2xl"
                            >
                                {/* Title */}
                                <motion.h3
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.2 }}
                                    className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 line-clamp-2"
                                >
                                    {currentMovie?.title || currentMovie?.name || ""}
                                </motion.h3>

                                {/* Meta Info */}
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.3 }}
                                    className="flex items-center gap-4 text-white/70 text-sm md:text-base mb-6"
                                >
                                    {currentMovie?.vote_average ? (
                                        <span className="flex items-center gap-2">
                                            <span className="text-gold-400 font-semibold">
                                                ★ {currentMovie.vote_average.toFixed(1)}
                                            </span>
                                        </span>
                                    ) : null}
                                    {currentMovie?.release_date ? (
                                        <span>{new Date(currentMovie.release_date).getFullYear()}</span>
                                    ) : null}
                                </motion.div>

                                {/* Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.4 }}
                                    className="text-white/80 text-sm md:text-base mb-8 line-clamp-3"
                                >
                                    {currentMovie?.overview || ""}
                                </motion.p>

                                {/* Action Buttons */}
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.5 }}
                                    className="flex gap-3"
                                >
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => currentMovie && onMovieClick?.(currentMovie)}
                                        className={`btn-primary flex items-center gap-2 px-6 py-3 rounded-lg font-semibold shadow-xl`}
                                    >
                                        <Play className="w-5 h-5" />
                                        Watch Now
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn-secondary flex items-center gap-2 px-6 py-3 rounded-lg font-semibold border border-white/20"
                                    >
                                        More Info
                                    </motion.button>
                                </motion.div>
                            </motion.div>

                            {/* Thumbnail Preview Cards - Bottom Right */}
                            <div className="absolute bottom-6 right-6 flex gap-2 z-20">
                                <AnimatePresence>
                                    {[visibleIndices[1], visibleIndices[2]].map((idx) => {
                                        const previewMovie = movies[idx];
                                        if (!previewMovie?.poster_path) return null;
                                        return (
                                            <motion.div
                                                key={previewMovie.id}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8 }}
                                                transition={{ duration: 0.3 }}
                                                className="relative w-20 h-28 md:w-24 md:h-32 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-gold-400 transition-all"
                                                onClick={() => handleDotClick(idx)}
                                            >
                                                <Image
                                                    src={getImageUrl(previewMovie.poster_path, "w342")}
                                                    alt={previewMovie.title || previewMovie.name || ""}
                                                    fill
                                                    className="object-cover hover:scale-110 transition-transform duration-300"
                                                />
                                                <div className="absolute inset-0 bg-black/20" />
                                            </motion.div>
                                        );
                                    })}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Pagination Dots */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="absolute bottom-6 left-6 flex gap-2 z-20"
                >
                    {movies.map((_, index) => (
                        <motion.button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className="relative"
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {/* Outer ring for active state */}
                            {index === currentIndex ? (
                                <motion.div
                                    layoutId="activeDot"
                                    className={`w-3 h-3 rounded-full bg-gradient-to-r ${accentBg} shadow-lg`}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            ) : (
                                <div className="w-3 h-3 rounded-full bg-white/30 hover:bg-white/50 transition-colors" />
                            )}

                            {/* Hover effect */}
                            <motion.div
                                initial={false}
                                animate={
                                    index === currentIndex
                                        ? { scale: 1.5, opacity: 0.3 }
                                        : { scale: 1, opacity: 0 }
                                }
                                className={`absolute inset-0 rounded-full bg-gradient-to-r ${accentBg}`}
                                transition={{ duration: 0.3 }}
                                style={{ pointerEvents: "none" }}
                            />
                        </motion.button>
                    ))}
                </motion.div>

                {/* Play/Pause Indicator on Auto-play */}
                <motion.div
                    animate={{ opacity: isAutoPlaying ? 0.5 : 0 }}
                    className="absolute top-6 right-6 z-20 text-white/60 text-xs font-medium pointer-events-none"
                >
                    {isAutoPlaying ? "Auto-playing..." : ""}
                </motion.div>
            </div>

            {/* Preview Grid - Cards below carousel */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-6 grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2"
            >
                {movies.slice(0, 8).map((movie, index) => (
                    <motion.button
                        key={movie.id}
                        onClick={() => handleDotClick(index)}
                        className={`relative aspect-[2/3] rounded-lg overflow-hidden group transition-all ${index === currentIndex ? `ring-2 ${accentBorder}` : ""
                            }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {movie.poster_path ? (
                            <Image
                                src={getImageUrl(movie.poster_path, "w342")}
                                alt={movie.title || movie.name || ""}
                                fill
                                className="object-cover"
                                sizes="100px"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-onyx-800 to-onyx-900" />
                        )}

                        {/* Hover Play Button */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center">
                                <Play className="w-4 h-4 text-black" />
                            </div>
                        </div>

                        {/* Active Indicator */}
                        {index === currentIndex && (
                            <motion.div
                                layoutId="activeCard"
                                className={`absolute inset-0 border-2 ${accentBorder} rounded-lg`}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                    </motion.button>
                ))}
            </motion.div>
        </div>
    );
}
