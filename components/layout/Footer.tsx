"use client";

import { motion } from "framer-motion";
import { Film, Twitter, Instagram, Youtube, Facebook, Github, Apple, Play } from "lucide-react";

const FOOTER_LINKS = {
  Company: ["About Us", "Careers", "Press", "Blog"],
  Support: ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service"],
  Discover: ["Browse Movies", "TV Shows", "New Releases", "Top Rated"],
  Social: [],
};

const SOCIAL_LINKS = [
  { Icon: Twitter, label: "Twitter", href: "#", color: "hover:text-sky-400" },
  { Icon: Instagram, label: "Instagram", href: "#", color: "hover:text-pink-400" },
  { Icon: Youtube, label: "YouTube", href: "#", color: "hover:text-red-500" },
  { Icon: Facebook, label: "Facebook", href: "#", color: "hover:text-blue-500" },
  { Icon: Github, label: "GitHub", href: "#", color: "hover:text-white" },
];

export default function Footer() {
  return (
    <footer className="relative bg-onyx-950 border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gold-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-crimson-500 to-gold-500 flex items-center justify-center">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight">
                <span className="gradient-text-gold">Flix</span>
                <span className="text-white">ora</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              The premium streaming destination for cinephiles. Watch thousands of movies and shows in stunning 4K with Dolby Atmos.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {SOCIAL_LINKS.map(({ Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`w-9 h-9 rounded-full glass flex items-center justify-center text-white/40 transition-all duration-200 ${color} hover:scale-110 hover:border-white/20`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* App Badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              <motion.a
                href="#"
                whileHover={{ scale: 1.04, y: -2 }}
                className="flex items-center gap-2.5 px-4 py-2.5 glass rounded-xl border border-white/10 hover:border-white/20 transition-all"
                id="footer-appstore-btn"
                aria-label="Download on App Store"
              >
                <Apple className="w-5 h-5 text-white" />
                <div className="text-left">
                  <p className="text-[10px] text-white/50">Download on the</p>
                  <p className="text-xs font-semibold text-white">App Store</p>
                </div>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.04, y: -2 }}
                className="flex items-center gap-2.5 px-4 py-2.5 glass rounded-xl border border-white/10 hover:border-white/20 transition-all"
                id="footer-googleplay-btn"
                aria-label="Get it on Google Play"
              >
                <Play className="w-5 h-5 text-white" />
                <div className="text-left">
                  <p className="text-[10px] text-white/50">Get it on</p>
                  <p className="text-xs font-semibold text-white">Google Play</p>
                </div>
              </motion.a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).slice(0, 3).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-sm font-semibold text-white/90 tracking-wide uppercase">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-gold-400 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="gradient-divider mt-12 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-sm">
          <p>© {new Date().getFullYear()} Flixora. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookies</a>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
