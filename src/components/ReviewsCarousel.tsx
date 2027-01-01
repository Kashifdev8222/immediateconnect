"use client";

import { useEffect, useState } from "react";
import { IconQuote, IconStar } from "@/components/icons";

const reviews = [
  {
    quote:
      "I spent two months on the demo account before putting real money in. That alone saved me from most beginner mistakes.",
    name: "Omar K.",
    role: "Day Trader, Dubai",
  },
  {
    quote:
      "The market analysis actually explains what it sees. I finally understand why a setup failed instead of just staring at red candles.",
    name: "Sarah T.",
    role: "Swing Trader, London",
  },
  {
    quote: "The risk tools changed how I trade. I plan my stop and position size before every single entry now.",
    name: "Liam R.",
    role: "Futures Trader, Sydney",
  },
  {
    quote: "Backtesting my ideas on old data killed my worst habits fast. If it failed for ten years, why would I trust it today?",
    name: "Ayesha M.",
    role: "Crypto Trader, Karachi",
  },
  {
    quote: "Signals come with reasons, not hype. I check the reasoning, do my own homework, and decide for myself.",
    name: "Daniel P.",
    role: "Options Trader, Toronto",
  },
  {
    quote: "As a beginner, plain language mattered most. No jargon walls, just clear explanations I can act on.",
    name: "Mei L.",
    role: "New Trader, Singapore",
  },
];

export default function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  const review = reviews[index];

  return (
    <div
      className="relative mx-auto max-w-3xl text-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex justify-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-electric-600 to-cyan-glow text-white shadow-[0_8px_32px_-8px_rgba(34,211,238,0.55)]">
          <IconQuote className="h-7 w-7" />
        </span>
      </div>
      <div aria-live="polite" className="mt-6" role="tabpanel" id="review-panel" aria-labelledby={`review-tab-${index}`}>
        <div key={index} className="animate-rise">
          <p className="font-display text-xl font-semibold leading-relaxed text-white md:text-2xl md:leading-snug">
            &ldquo;{review.quote}&rdquo;
          </p>
          <div className="mt-7 flex items-center justify-center gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <IconStar key={i} className="h-4 w-4" />
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold text-white">{review.name}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-white/45">{review.role}</p>
        </div>
      </div>

      <div className="mt-9 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => setIndex((index - 1 + reviews.length) % reviews.length)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition-all hover:border-electric-400 hover:bg-electric-500/20"
          aria-label="Previous review"
        >
          ←
        </button>
        <div className="flex items-center gap-2" role="tablist" aria-label="Review navigation">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              id={`review-tab-${i}`}
              aria-selected={i === index}
              aria-controls="review-panel"
              onClick={() => setIndex(i)}
              aria-label={`Show review ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-7 bg-gradient-to-r from-electric-500 to-cyan-glow" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setIndex((index + 1) % reviews.length)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition-all hover:border-electric-400 hover:bg-electric-500/20"
          aria-label="Next review"
        >
          →
        </button>
      </div>
    </div>
  );
}
