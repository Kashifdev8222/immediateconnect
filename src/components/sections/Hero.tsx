import Link from "next/link";
import HeroDashboard from "@/components/HeroDashboard";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* atmosphere */}
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(59,130,246,0.16), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="glow-orb -left-24 top-32 h-80 w-80 bg-electric-600/20 animate-orb" aria-hidden="true" />
      <div className="glow-orb -right-24 top-64 h-96 w-96 bg-cyan-glow/15 animate-orb" style={{ animationDelay: "-7s" }} aria-hidden="true" />

      <div className="container-x relative grid min-h-[100svh] items-center gap-14 pb-16 pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-20 lg:pt-28">
        <div className="relative z-10 mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <div className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-electric-500/30 bg-electric-500/10 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-cyan-glow animate-pulse-soft" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-200">
              Next-Gen AI Trading Platform
            </span>
          </div>

          <h1
            className="animate-rise mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[64px]"
            style={{ animationDelay: "120ms" }}
          >
            Trade The Markets With{" "}
            <span className="gradient-text">AI-Powered Precision</span>
          </h1>

          <p
            className="animate-rise mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg lg:mx-0"
            style={{ animationDelay: "240ms" }}
          >
            Immediate Connect brings AI market analysis, smart trading signals, risk controls, and a free demo account
            into one sleek platform. Learn the markets, practice without risk, and trade with a plan.
          </p>

          <div
            className="animate-rise mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            style={{ animationDelay: "440ms" }}
          >
            <Link href="/#signup" className="btn-primary">
              Start Trading Free
            </Link>
            <Link href="/#features" className="btn-ghost">
              Explore The Platform
            </Link>
          </div>

          <p
            className="animate-rise mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/60 lg:justify-start"
            style={{ animationDelay: "520ms" }}
          >
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-signal" />
              Free demo account
            </span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-cyan-glow" />
              No download needed
            </span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-gold" />
              24/7 market access
            </span>
          </p>
        </div>

        <div className="animate-rise relative" style={{ animationDelay: "260ms" }}>
          <HeroDashboard />
        </div>
      </div>
    </section>
  );
}
