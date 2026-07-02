"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Film Critic",
    avatar: "SM",
    color: "from-pink-500 to-rose-500",
    rating: 5,
    text: "Flixora has completely transformed how I watch movies. The 4K quality is breathtaking, and the AI recommendations are frighteningly accurate. It's the Netflix killer we've all been waiting for.",
  },
  {
    id: 2,
    name: "James Rodriguez",
    role: "Cinephile",
    avatar: "JR",
    color: "from-blue-500 to-indigo-500",
    rating: 5,
    text: "The interface is absolutely stunning — smooth, responsive, and incredibly beautiful. The Dolby Atmos audio combined with 4K visuals makes every movie feel like a theater experience.",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "UX Designer",
    avatar: "PS",
    color: "from-gold-500 to-amber-500",
    rating: 5,
    text: "As a designer, I appreciate how every detail has been crafted with care. The glassmorphism UI, smooth animations, and thoughtful interactions make Flixora a joy to use every single day.",
  },
  {
    id: 4,
    name: "Marcus Chen",
    role: "Tech Blogger",
    avatar: "MC",
    color: "from-green-500 to-teal-500",
    rating: 5,
    text: "I've tried every streaming platform out there, but Flixora is in a league of its own. The custom video player is phenomenal — PiP, keyboard shortcuts, quality selection — it's all perfect.",
  },
  {
    id: 5,
    name: "Emma Wilson",
    role: "Movie Enthusiast",
    avatar: "EW",
    color: "from-purple-500 to-violet-500",
    rating: 5,
    text: "The offline download feature is a game-changer for my commute. And the continue watching feature syncs perfectly across all my devices. Flixora Premium is worth every penny.",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => {
      setCurrent(p => (p + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(t);
  }, [auto]);

  const prev = () => { setCurrent(p => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length); setAuto(false); };
  const next = () => { setCurrent(p => (p + 1) % TESTIMONIALS.length); setAuto(false); };

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(225,29,72,0.15) 0%, transparent 60%)" }}
      />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-heading text-white mb-3">
            What our <span className="gradient-text-crimson">users say</span>
          </h2>
          <p className="text-white/40 text-base">Real reviews from real cinephiles.</p>
        </motion.div>

        {/* Testimonial */}
        <div className="max-w-2xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="glass rounded-3xl p-8 md:p-10 border border-white/8 relative overflow-hidden text-center"
              id={`testimonial-${t.id}`}
            >
              {/* Quote icon */}
              <Quote className="w-12 h-12 text-gold-500/20 mx-auto mb-6" />

              {/* Text */}
              <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light mb-8 italic">
                "{t.text}"
              </p>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center justify-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {t.avatar}
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-white/40 text-sm">{t.role}</p>
                </div>
              </div>

              {/* BG glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500/3 to-transparent pointer-events-none rounded-3xl" />
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              id="testimonial-prev-btn"
              onClick={prev}
              className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-gold-500/30 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  id={`testimonial-dot-${i}`}
                  onClick={() => { setCurrent(i); setAuto(false); }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 h-2 bg-gold-500"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              id="testimonial-next-btn"
              onClick={next}
              className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-gold-500/30 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
