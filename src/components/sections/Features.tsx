import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IconChart, IconSignal, IconGauge, IconFlask, IconGlobe, IconHeadset } from "@/components/icons";

const features = [
  {
    icon: IconChart,
    tag: "Analysis",
    title: "AI Market Analysis",
    text: "Watch the AI read trend direction, momentum, and volatility across your watchlist, then explain it in plain words you can actually use.",
    href: "/ai-market-analysis",
  },
  {
    icon: IconSignal,
    tag: "Signals",
    title: "Smart Trading Signals",
    text: "Get clear trade ideas with the full reasoning attached. Check the logic yourself, plan your risk, and make your own call.",
    href: "/trading-signals",
  },
  {
    icon: IconGauge,
    tag: "Protection",
    title: "Risk Management",
    text: "Position sizing, stop planning, and exposure tracking built into every trade, so one bad day never becomes a blown account.",
    href: "/risk-management",
  },
  {
    icon: IconFlask,
    tag: "Practice",
    title: "Free Demo Account",
    text: "Trade with virtual funds in realistic market conditions. Build skill, test strategies, and make your beginner mistakes for free.",
    href: "/demo-account",
  },
  {
    icon: IconGlobe,
    tag: "Access",
    title: "Global Markets",
    text: "Crypto, forex, stocks, indices, and commodities: all from one dashboard, with the instruments available in your region.",
    href: "/markets",
  },
  {
    icon: IconHeadset,
    tag: "Support",
    title: "24/7 Human Support",
    text: "Real people, around the clock. Whether it's a platform question or account help, our team has your back at any hour.",
    href: "/contact",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative scroll-mt-20 border-t border-white/10 bg-ink py-24 lg:py-32">
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-500/70 to-transparent"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                The Toolkit
              </p>
              <h2 className="mt-5 max-w-xl font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
                Everything You Need To Trade Smarter
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/60 md:text-base">
              Five core tools, one mission: turn market noise into clear, actionable decisions, with your risk
              protected at every step.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={Math.min((i % 3) * 80, 240)} className="h-full">
              <Link
                href={f.href}
                aria-label={`Explore ${f.title}`}
                className="glass-tile group flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric-400/40 hover:bg-white/[0.06] hover:shadow-[0_20px_48px_-16px_rgba(59,130,246,0.35)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric-600/25 to-cyan-glow/15 text-cyan-glow transition-all duration-300 group-hover:from-electric-600 group-hover:to-cyan-glow group-hover:text-white">
                  <f.icon className="h-6 w-6" />
                </span>
                <div className="mt-6 w-full">
                  <span className="rounded-full border border-electric-500/30 bg-electric-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-electric-300">
                    {f.tag}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{f.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-glow">
                    Explore
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
