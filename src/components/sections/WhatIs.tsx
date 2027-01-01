import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { IconBolt, IconChart, IconFlask, IconShield } from "@/components/icons";

const stats = [
  { icon: IconBolt, value: 24, suffix: "/7", label: "Market Coverage", note: "Markets never sleep, neither do our tools" },
  { icon: IconChart, value: 150, suffix: "+", label: "Tradeable Markets", note: "Crypto, forex, stocks, indices & commodities" },
  { icon: IconFlask, value: 0, suffix: "", label: "Cost To Start", note: "Free demo account with virtual funds" },
  { icon: IconShield, value: 5, suffix: "", label: "Core Platform Tools", note: "Analysis, signals, risk, demo & markets" },
];

export default function WhatIs() {
  return (
    <section id="what-is" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-panel py-24 lg:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="glow-orb -left-32 bottom-0 h-72 w-72 bg-electric-600/10 animate-orb" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center text-cyan-glow">
              <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
              The Platform
              <span className="h-px w-8 bg-gradient-to-r from-cyan-glow to-electric-500" />
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              What Is Immediate Connect?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
              Immediate Connect is an AI-powered trading platform designed to give every trader, from first-timers to
              veterans, the intelligence, tools, and guardrails they need. Our mission is simple: help you understand
              the markets, protect your capital, and make decisions with confidence instead of guesswork.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="h-full">
              <div className="glass-tile group h-full p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-electric-400/40 hover:shadow-[0_18px_44px_-18px_rgba(37,99,235,0.35)]">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric-600/25 to-cyan-glow/15 text-cyan-glow transition-all duration-300 group-hover:from-electric-600 group-hover:to-cyan-glow group-hover:text-white group-hover:shadow-[0_8px_20px_-6px_rgba(34,211,238,0.5)]">
                  <s.icon className="h-6 w-6" />
                </span>
                <p className="mt-5 font-display text-4xl font-bold text-white">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white/85">{s.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/45">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
