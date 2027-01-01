import Link from "next/link";
import Reveal from "@/components/Reveal";

const reasons = [
  {
    n: "01",
    title: "AI That Explains Its Thinking",
    text: "Every analysis and signal comes with plain-language reasoning. You always know why the AI sees what it sees.",
  },
  {
    n: "02",
    title: "Practice Before You Risk A Cent",
    text: "A full demo account with virtual funds lets you learn the markets and test ideas without financial pressure.",
  },
  {
    n: "03",
    title: "Risk Built Into Every Trade",
    text: "Position sizing, stops, and exposure tracking are part of the workflow, not an afterthought.",
  },
  {
    n: "04",
    title: "One Dashboard, Every Market",
    text: "Crypto, forex, stocks, indices, and commodities together in one place. No juggling five apps.",
  },
  {
    n: "05",
    title: "Built For Beginners And Pros",
    text: "Simple enough for your first trade, powerful enough for your thousandth. The tools grow with you.",
  },
  {
    n: "06",
    title: "Honest About The Markets",
    text: "Nobody can promise profits, and we won't pretend otherwise. You'll get tools and transparency, never hype.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-panel py-24 lg:py-32">
      <span
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-electric-500/70 to-transparent"
        aria-hidden="true"
      />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="glow-orb -left-32 top-1/3 h-80 w-80 bg-electric-600/10 animate-orb" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                Why Immediate Connect
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
                Why Traders Choose Immediate Connect
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
                Plenty of platforms sell hype. We built Immediate Connect around the things that actually keep traders
                in the game: understanding, practice, and disciplined risk management.
              </p>
            </div>
            <Link href="/#signup" className="btn-ghost-soft shrink-0 self-start lg:self-end">
              Start Free Today
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={Math.min((i % 3) * 90, 270)} className="h-full">
              <div className="glass-tile group relative h-full overflow-hidden p-8 transition-all duration-300 hover:-translate-y-1 hover:border-electric-400/40">
                <span
                  className="absolute left-0 top-0 h-0.5 w-0 bg-gradient-to-r from-electric-500 to-cyan-glow transition-all duration-500 group-hover:w-full"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-3">
                  <span className="font-display text-sm font-bold tracking-[0.2em] text-cyan-glow">{r.n}</span>
                  <span className="h-px w-6 bg-electric-500/50" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55 sm:text-base">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
