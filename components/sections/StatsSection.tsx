"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Film, Tv, Globe } from "lucide-react";

const STATS = [
  { icon: <Users className="w-8 h-8" />, value: 50, suffix: "M+", label: "Happy Users", color: "from-blue-500 to-cyan-500" },
  { icon: <Film className="w-8 h-8" />, value: 250, suffix: "K+", label: "Movies", color: "from-gold-500 to-amber-500" },
  { icon: <Tv className="w-8 h-8" />, value: 15, suffix: "K+", label: "TV Shows", color: "from-crimson-500 to-rose-500" },
  { icon: <Globe className="w-8 h-8" />, value: 190, suffix: "+", label: "Countries", color: "from-green-500 to-emerald-500" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="py-20 relative overflow-hidden">
      {/* BG gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-onyx-950 via-onyx-900/20 to-onyx-950 pointer-events-none" />
      <div className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.08) 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="section-heading text-white mb-3">
            Trusted by <span className="gradient-text-gold">millions worldwide</span>
          </h2>
          <p className="text-white/40 text-base max-w-md mx-auto">
            Join the global community of cinephiles who call Flixora home.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ scale: 1.04, y: -4 }}
              className="glass rounded-2xl p-6 md:p-8 text-center border border-white/5 hover:border-white/10 transition-all duration-300 relative overflow-hidden group"
              id={`stat-card-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              {/* Number */}
              <div className={`text-4xl md:text-5xl font-black mb-1 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white/50 text-sm font-medium">{stat.label}</p>

              {/* Radial glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl pointer-events-none`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
