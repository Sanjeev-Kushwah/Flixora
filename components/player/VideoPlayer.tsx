"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, Pause, Volume2, VolumeX, Maximize, Minimize,
  SkipBack, SkipForward, Settings, X, PictureInPicture,
  Subtitles, Gauge, ChevronUp
} from "lucide-react";
import type { Movie } from "@/types/movie";
import { formatRuntime } from "@/lib/utils";

interface VideoPlayerProps {
  movie: Movie;
  onClose: () => void;
  initialProgress?: number;
}

const QUALITY_OPTIONS = ["480p", "720p", "1080p", "4K"];
const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const SUBTITLE_OPTIONS = ["Off", "English", "Spanish", "French", "Hindi", "Japanese"];
const AUDIO_OPTIONS = ["English", "Spanish", "French", "Hindi", "Original"];

// Demo video (royalty-free Big Buck Bunny)
const DEMO_VIDEO_URL = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export default function VideoPlayer({ movie, onClose, initialProgress = 0 }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [quality, setQuality] = useState("1080p");
  const [speed, setSpeed] = useState(1);
  const [subtitle, setSubtitle] = useState("Off");
  const [audioLang, setAudioLang] = useState("English");
  const [showSettings, setShowSettings] = useState(false);
  const [settingsTab, setSettingsTab] = useState<"quality" | "speed" | "subtitle" | "audio">("quality");
  const [isPiP, setIsPiP] = useState(false);
  const [buffered, setBuffered] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Init: seek to saved progress
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.addEventListener("loadedmetadata", () => {
      if (initialProgress > 0 && initialProgress < 100) {
        video.currentTime = (initialProgress / 100) * video.duration;
      }
    });
  }, [initialProgress]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setIsPlaying(true); }
    else { v.pause(); setIsPlaying(false); }
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, []);

  const handleVolumeChange = (val: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    setVolume(val);
    setIsMuted(val === 0);
  };

  const handleSeek = (val: number) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    v.currentTime = (val / 100) * duration;
  };

  const skip = (sec: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(duration, v.currentTime + sec));
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const togglePiP = async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
        setIsPiP(false);
      } else {
        await v.requestPictureInPicture();
        setIsPiP(true);
      }
    } catch (e) {
      console.log("PiP not supported");
    }
  };

  const changeSpeed = (s: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = s;
    setSpeed(s);
    setShowSettings(false);
  };

  // Show/hide controls
  const resetControlsTimer = useCallback(() => {
    setShowControls(true);
    if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current);
    if (isPlaying) {
      controlsTimerRef.current = setTimeout(() => setShowControls(false), 3000);
    }
  }, [isPlaying]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["Space", "ArrowLeft", "ArrowRight", "KeyM", "KeyF"].includes(e.code)) {
        e.preventDefault();
        if (e.code === "Space") togglePlay();
        if (e.code === "ArrowLeft") skip(-10);
        if (e.code === "ArrowRight") skip(10);
        if (e.code === "KeyM") toggleMute();
        if (e.code === "KeyF") toggleFullscreen();
        resetControlsTimer();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePlay, toggleMute, resetControlsTimer]);

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[500] bg-black flex items-center justify-center"
    >
      <div
        ref={containerRef}
        className="video-player-container w-full max-w-6xl mx-auto relative"
        style={{ aspectRatio: "16/9" }}
        onMouseMove={resetControlsTimer}
        onMouseLeave={() => isPlaying && setShowControls(false)}
        onClick={(e) => {
          if ((e.target as HTMLElement).tagName !== "INPUT" && !showSettings) {
            togglePlay();
          }
        }}
      >
        {/* Video */}
        <video
          ref={videoRef}
          src={DEMO_VIDEO_URL}
          className="w-full h-full object-contain bg-black"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onProgress={(e) => {
            const buf = e.currentTarget.buffered;
            if (buf.length > 0) {
              setBuffered((buf.end(buf.length - 1) / e.currentTarget.duration) * 100);
            }
          }}
          onWaiting={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onLoadedData={() => setIsLoading(false)}
          onClick={(e) => e.stopPropagation()}
        />

        {/* Loading Spinner */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-2 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
          </div>
        )}

        {/* Movie Title Overlay */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-4 flex items-center justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="text-white font-bold text-sm md:text-base">{movie.title || movie.name}</p>
                <p className="text-white/50 text-xs">Flixora Original</p>
              </div>
              <div className="flex items-center gap-2">
                {/* PiP */}
                <button
                  id="player-pip-btn"
                  onClick={togglePiP}
                  className={`w-8 h-8 rounded-lg glass flex items-center justify-center text-white/60 hover:text-white transition-all ${isPiP ? "text-gold-400" : ""}`}
                  aria-label="Picture in Picture"
                >
                  <PictureInPicture className="w-3.5 h-3.5" />
                </button>
                {/* Close */}
                <button
                  id="player-close-btn"
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/60 hover:text-white transition-all"
                  aria-label="Close player"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="video-controls"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Progress bar */}
              <div className="relative mb-3 group/seek">
                {/* Buffered */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 h-1 rounded bg-white/20 pointer-events-none"
                  style={{ width: `${buffered}%` }}
                />
                <input
                  id="player-seek-bar"
                  type="range"
                  min={0}
                  max={100}
                  step={0.1}
                  value={progressPct}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  className="seek-bar relative z-10"
                  aria-label="Video progress"
                />
              </div>

              {/* Controls Row */}
              <div className="flex items-center gap-3 md:gap-4">
                {/* Play/Pause */}
                <button
                  id="player-play-btn"
                  onClick={togglePlay}
                  className="text-white hover:text-gold-400 transition-colors"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying
                    ? <Pause className="w-6 h-6 fill-white" />
                    : <Play className="w-6 h-6 fill-white" />
                  }
                </button>

                {/* Skip */}
                <button id="player-skip-back-btn" onClick={() => skip(-10)} className="text-white/60 hover:text-white transition-colors hidden sm:block" aria-label="Skip back 10 seconds">
                  <SkipBack className="w-4 h-4" />
                </button>
                <button id="player-skip-fwd-btn" onClick={() => skip(10)} className="text-white/60 hover:text-white transition-colors hidden sm:block" aria-label="Skip forward 10 seconds">
                  <SkipForward className="w-4 h-4" />
                </button>

                {/* Volume */}
                <div className="flex items-center gap-2 group/vol">
                  <button id="player-mute-btn" onClick={toggleMute} className="text-white/70 hover:text-white transition-colors" aria-label="Toggle mute">
                    {isMuted || volume === 0
                      ? <VolumeX className="w-4 h-4" />
                      : <Volume2 className="w-4 h-4" />
                    }
                  </button>
                  <input
                    id="player-volume-bar"
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    className="volume-bar hidden sm:block"
                    aria-label="Volume"
                  />
                </div>

                {/* Time */}
                <span className="text-white/60 text-xs font-mono ml-1 hidden sm:block">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Speed indicator */}
                {speed !== 1 && (
                  <span className="text-gold-400 text-xs font-bold">{speed}×</span>
                )}

                {/* Settings */}
                <div className="relative">
                  <button
                    id="player-settings-btn"
                    onClick={() => setShowSettings(!showSettings)}
                    className={`text-white/60 hover:text-white transition-colors ${showSettings ? "text-gold-400" : ""}`}
                    aria-label="Settings"
                  >
                    <Settings className="w-4 h-4" />
                  </button>

                  <AnimatePresence>
                    {showSettings && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute bottom-10 right-0 w-56 glass-dark rounded-xl border border-white/10 overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Tabs */}
                        <div className="flex border-b border-white/10">
                          {(["quality", "speed", "subtitle", "audio"] as const).map(tab => (
                            <button
                              key={tab}
                              id={`settings-tab-${tab}`}
                              onClick={() => setSettingsTab(tab)}
                              className={`flex-1 py-2 text-[10px] font-medium capitalize transition-colors ${settingsTab === tab ? "text-gold-400 bg-gold-500/10" : "text-white/50 hover:text-white"}`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>
                        <div className="p-2 max-h-48 overflow-y-auto">
                          {settingsTab === "quality" && QUALITY_OPTIONS.map(q => (
                            <button key={q} id={`quality-${q}`} onClick={() => { setQuality(q); setShowSettings(false); }}
                              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${quality === q ? "bg-gold-500/20 text-gold-400" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>
                              {q} {q === "1080p" ? "HD" : q === "4K" ? "⚡" : ""}
                            </button>
                          ))}
                          {settingsTab === "speed" && SPEED_OPTIONS.map(s => (
                            <button key={s} id={`speed-${s}`} onClick={() => changeSpeed(s)}
                              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${speed === s ? "bg-gold-500/20 text-gold-400" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>
                              {s}× {s === 1 ? "(Normal)" : ""}
                            </button>
                          ))}
                          {settingsTab === "subtitle" && SUBTITLE_OPTIONS.map(s => (
                            <button key={s} id={`subtitle-${s}`} onClick={() => { setSubtitle(s); setShowSettings(false); }}
                              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${subtitle === s ? "bg-gold-500/20 text-gold-400" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>
                              {s}
                            </button>
                          ))}
                          {settingsTab === "audio" && AUDIO_OPTIONS.map(a => (
                            <button key={a} id={`audio-${a}`} onClick={() => { setAudioLang(a); setShowSettings(false); }}
                              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${audioLang === a ? "bg-gold-500/20 text-gold-400" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>
                              {a}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Fullscreen */}
                <button
                  id="player-fullscreen-btn"
                  onClick={toggleFullscreen}
                  className="text-white/60 hover:text-white transition-colors"
                  aria-label="Toggle fullscreen"
                >
                  {isFullscreen
                    ? <Minimize className="w-4 h-4" />
                    : <Maximize className="w-4 h-4" />
                  }
                </button>
              </div>

              {/* Keyboard hints */}
              <div className="mt-2 hidden md:flex items-center gap-4 text-white/25 text-[10px]">
                <span>Space: Play/Pause</span>
                <span>←/→: Skip 10s</span>
                <span>M: Mute</span>
                <span>F: Fullscreen</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
