"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, Star, Users, Crown } from "lucide-react";

const PLANS = [
  {
    id: "free",
    name: "Free",
    icon: <Star className="w-5 h-5" />,
    price: 0,
    period: "forever",
    color: "from-gray-500 to-slate-500",
    featured: false,
    description: "Start streaming with limited content and quality.",
    features: [
      "720p HD streaming",
      "500+ movies & shows",
      "Ad-supported",
      "1 device at a time",
      "Mobile only",
      "Standard search",
    ],
    missing: ["4K streaming", "Offline downloads", "AI recommendations", "Multi-device"],
  },
  {
    id: "premium",
    name: "Premium",
    icon: <Zap className="w-5 h-5" />,
    price: 14.99,
    period: "month",
    color: "from-gold-500 to-crimson-500",
    featured: true,
    description: "The ultimate individual streaming experience.",
    features: [
      "4K Ultra HD + HDR",
      "250,000+ movies & shows",
      "Zero ads",
      "2 devices simultaneously",
      "Offline downloads (25 titles)",
      "AI-powered recommendations",
      "Voice search",
      "Dolby Atmos audio",
      "Custom video player",
    ],
    missing: [],
  },
  {
    id: "family",
    name: "Family",
    icon: <Users className="w-5 h-5" />,
    price: 22.99,
    period: "month",
    color: "from-purple-500 to-indigo-500",
    featured: false,
    description: "Everything in Premium, for the whole family.",
    features: [
      "Everything in Premium",
      "Up to 6 profiles",
      "4 devices simultaneously",
      "Offline downloads (50 titles)",
      "Kids mode with parental controls",
      "Family sharing",
      "Priority support",
    ],
    missing: [],
  },
];

export default function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(ellipse at 50% 100%, rgba(245,158,11,0.06) 0%, transparent 60%)" }}
      />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 badge badge-gold mb-4">
            <Crown className="w-3.5 h-3.5" /> Pricing Plans
          </div>
          <h2 className="section-heading text-white mb-4">
            Choose your <span className="gradient-text-gold">perfect plan</span>
          </h2>
          <p className="text-white/40 text-base max-w-md mx-auto mb-8">
            Flexible plans for every kind of movie lover. Cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-1 glass rounded-full p-1 border border-white/10">
            <button
              id="billing-monthly-btn"
              onClick={() => setBilling("monthly")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                billing === "monthly" ? "bg-gold-500 text-black" : "text-white/60 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              id="billing-yearly-btn"
              onClick={() => setBilling("yearly")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                billing === "yearly" ? "bg-gold-500 text-black" : "text-white/60 hover:text-white"
              }`}
            >
              Yearly <span className="text-[10px] font-bold text-green-400 ml-1">-20%</span>
            </button>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => {
            const price = billing === "yearly" ? (plan.price * 0.8).toFixed(2) : plan.price.toFixed(2);
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: plan.featured ? -10 : -6 }}
                className={`pricing-card relative ${plan.featured ? "featured" : ""} ${
                  plan.featured ? "scale-105 shadow-2xl" : ""
                }`}
                id={`pricing-card-${plan.id}`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className="badge badge-gold text-xs px-4 py-1.5 shadow-lg">
                      ⭐ Most Popular
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center text-white shadow-md`}>
                    {plan.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    <p className="text-white/40 text-xs">{plan.description}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-black text-white">
                      {plan.price === 0 ? "Free" : `$${price}`}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-white/40 text-sm mb-2">/{billing === "yearly" ? "mo" : "month"}</span>
                    )}
                  </div>
                  {billing === "yearly" && plan.price > 0 && (
                    <p className="text-green-400 text-xs mt-1">Billed ${(Number(price) * 12).toFixed(0)}/year</p>
                  )}
                </div>

                {/* CTA */}
                <button
                  id={`pricing-cta-${plan.id}`}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all mb-6 ${
                    plan.featured
                      ? "btn-gold"
                      : "btn-secondary border border-white/10"
                  }`}
                >
                  {plan.price === 0 ? "Get Started Free" : `Start ${plan.name}`}
                </button>

                {/* Divider */}
                <div className="border-t border-white/8 mb-5" />

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/25 text-sm mt-10"
        >
          All plans include a 7-day free trial. No credit card required. Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
}
