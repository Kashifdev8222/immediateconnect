"use client";

import { useEffect, useState } from "react";

/* Animated live-trading dashboard mockup for the hero.
   Pure SVG candlesticks + price line, drawn in on load; prices tick gently. */

const candles = [
  { x: 0, o: 130, h: 108, l: 148, c: 122, up: true },
  { x: 26, o: 122, h: 98, l: 132, c: 112, up: true },
  { x: 52, o: 112, h: 90, l: 118, c: 96, up: true },
  { x: 78, o: 96, h: 104, l: 76, c: 84, up: false },
  { x: 104, o: 84, h: 66, l: 92, c: 72, up: true },
  { x: 130, o: 72, h: 52, l: 80, c: 58, up: true },
  { x: 156, o: 58, h: 68, l: 40, c: 46, up: false },
  { x: 182, o: 46, h: 30, l: 54, c: 36, up: true },
  { x: 208, o: 36, h: 44, l: 20, c: 26, up: false },
  { x: 234, o: 26, h: 14, l: 34, c: 20, up: true },
];

const line =
  "M0 122 C 40 110, 80 96, 110 84 C 150 68, 190 46, 234 20";

function buildArea(line: string) {
  return `${line} L 234 220 L 0 220 Z`;
}

export default function HeroDashboard() {
  const [price, setPrice] = useState(97412.5);

  useEffect(() => {
    const id = setInterval(() => {
      setPrice((p) => +(p * (1 + (Math.random() - 0.5) * 0.0012)).toFixed(1));
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
      {/* glow behind the dashboard */}
      <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-electric-600/25 via-transparent to-cyan-glow/20 blur-2xl" />

      <div className="glass-card relative p-5 shadow-2xl shadow-black/50 sm:p-6">
        {/* window header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal/80" />
            <span className="ml-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              BTC/USD · 4h
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-semibold">
            <span className="rounded-full bg-signal/15 px-3 py-1 text-signal">Bullish</span>
            <span className="flex items-center gap-1.5 rounded-full bg-electric-500/15 px-3 py-1 text-electric-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow animate-pulse-soft" />
              AI Live
            </span>
          </div>
        </div>

        {/* price headline */}
        <div className="flex items-end gap-3">
          <span className="tabular font-display text-3xl font-bold text-white">${price.toLocaleString()}</span>
          <span className="mb-1 text-sm font-semibold text-signal">+2.41%</span>
        </div>

        {/* chart */}
        <svg viewBox="0 0 234 220" className="mt-4 w-full" role="img" aria-label="Animated candlestick chart trending upward">
          <defs>
            <linearGradient id="hd-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="hd-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[40, 80, 120, 160, 200].map((y) => (
            <line key={y} x1="0" y1={y} x2="234" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          ))}

          <path d={buildArea(line)} fill="url(#hd-area)" />
          <path
            d={line}
            fill="none"
            stroke="url(#hd-line)"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-draw"
          />

          {candles.map((cd, i) => (
            <g key={cd.x} className="animate-candle" style={{ animationDelay: `${0.5 + i * 0.07}s` }}>
              <line
                x1={cd.x + 6}
                y1={cd.h}
                x2={cd.x + 6}
                y2={cd.l}
                stroke={cd.up ? "#34d399" : "#f87171"}
                strokeWidth="1.4"
              />
              <rect
                x={cd.x + 2}
                y={Math.min(cd.o, cd.c)}
                width="8"
                height={Math.max(Math.abs(cd.c - cd.o), 3)}
                rx="1.5"
                fill={cd.up ? "#34d399" : "#f87171"}
              />
            </g>
          ))}

          {/* AI insight marker */}
          <line x1="156" y1="20" x2="156" y2="200" stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="5 6" />
          <circle cx="234" cy="20" r="5" fill="#22d3ee" className="animate-pulse-soft" />
          <circle cx="234" cy="20" r="10" fill="#22d3ee" opacity="0.25" className="animate-pulse-soft" />
        </svg>

        {/* stats row */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 sm:gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">AI Sentiment</p>
            <p className="mt-1 text-sm font-bold text-signal">Strong Buy</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Volatility</p>
            <p className="mt-1 text-sm font-bold text-white">Moderate</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Risk Level</p>
            <p className="mt-1 text-sm font-bold text-gold">Planned</p>
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="animate-floaty glass-tile absolute -left-3 top-14 hidden px-4 py-2.5 text-xs font-semibold text-white shadow-xl sm:block md:-left-10">
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
        Breakout detected
      </div>
      <div
        className="animate-floaty glass-tile absolute -right-3 top-40 hidden px-4 py-2.5 text-xs font-semibold text-white shadow-xl sm:block md:-right-8"
        style={{ animationDelay: "1.4s" }}
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-cyan-glow align-middle" />
        Stop loss set
      </div>
      <div
        className="animate-floaty glass-tile absolute -bottom-4 right-10 hidden px-4 py-2.5 text-xs font-semibold text-white shadow-xl md:block"
        style={{ animationDelay: "2.6s" }}
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gold align-middle" />
        Volume rising
      </div>
    </div>
  );
}
