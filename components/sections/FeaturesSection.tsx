"use client";

import { motion } from "framer-motion";
import {
  Tv2, Volume2, Smartphone, Download, Brain, Mic,
  History, Bookmark, ShieldCheck, Zap, Globe, Star
} from "lucide-react";

const FEATURES = [
  {
    icon: <Tv2 className="w-7 h-7" />,
    title: "4K Streaming",
    desc: "Crystal clear 4K Ultra HD with HDR10+ support for an unmatched visual experience.",
    color: "from-blue-500 to-cyan-500",
    glow: "rgba(59, 130, 246, 0.15)",
  },
  {
    icon: <Volume2 className="w-7 h-7" />,
    title: "Dolby Atmos",
    desc: "Immersive 3D surround sound that puts you at the center of the story.",
    color: "from-purple-500 to-violet-500",
    glow: "rgba(139, 92, 246, 0.15)",
  },
  {
    icon: <Smartphone className="w-7 h-7" />,
    title: "Multi-Device",
    desc: "Watch on your TV, phone, tablet, or laptop. Stream on up to 4 screens simultaneously.",
    color: "from-green-500 to-emerald-500",
    glow: "rgba(16, 185, 129, 0.15)",
  },
  {
    icon: <Download className="w-7 h-7" />,
    title: "Offline Downloads",
    desc: "Download your favorites and watch them anywhere, even without internet.",
    color: "from-gold-500 to-amber-500",
    glow: "rgba(245, 158, 11, 0.15)",
  },
  {
    icon: <Brain className="w-7 h-7" />,
    title: "AI Recommendations",
    desc: "Smart personalized picks powered by AI that learns your taste over time.",
    color: "from-crimson-500 to-rose-500",
    glow: "rgba(225, 29, 72, 0.15)",
  },
  {
    icon: <Mic className="w-7 h-7" />,
    title: "Voice Search",
    desc: "Find movies instantly using natural voice commands — just say what you want.",
    color: "from-orange-500 to-red-500",
    glow: "rgba(249, 115, 22, 0.15)",
  },
  {
    icon: <History className="w-7 h-7" />,
    title: "Continue Watching",
    desc: "Pick up exactly where you left off, across any device, at any time.",
    color: "from-teal-500 to-cyan-500",
    glow: "rgba(20, 184, 166, 0.15)",
  },
  {
    icon: <Bookmark className="w-7 h-7" />,
    title: "Watchlist",
    desc: "Save movies and shows to your personal watchlist and never miss a title.",
    color: "from-indigo-500 to-blue-500",
    glow: "rgba(99, 102, 241, 0.15)",
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: "No Ads Premium",
    desc: "Enjoy uninterrupted streaming with zero ads on our premium and family plans.",
    color: "from-gold-500 to-gold-700",
    glow: "rgba(245, 158, 11, 0.15)",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-onyx-950/50 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-1 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 badge badge-gold mb-4">
            <Zap className="w-3.5 h-3.5" /> Premium Features
          </div>
          <h2 className="section-heading text-white mb-4">
            Everything you need for the{" "}
            <span className="gradient-text-gold">perfect watch</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Flixora brings together cutting-edge technology and cinematic content for an unparalleled streaming experience.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 cursor-default relative overflow-hidden"
              style={{
                boxShadow: `0 0 0 1px rgba(255,255,255,0.05)`,
              }}
              id={`feature-card-${f.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(ellipse at 30% 30%, ${f.glow} 0%, transparent 70%)` }}
              />

              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {f.icon}
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>

              {/* Subtle corner accent */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${f.color} opacity-5 rounded-bl-full pointer-events-none`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
