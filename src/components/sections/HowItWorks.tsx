import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IconUser, IconFlask, IconRocket } from "@/components/icons";

const steps = [
  {
    icon: IconUser,
    title: "Create Your Free Account",
    text: "Sign up in under a minute. No credit card, no downloads, no lock-in. Your dashboard is ready immediately.",
  },
  {
    icon: IconFlask,
    title: "Practice With Virtual Funds",
    text: "Explore the AI tools and trade the demo account with virtual funds. Learn the platform and build your skills risk-free.",
  },
  {
    icon: IconRocket,
    title: "Trade With AI Insights",
    text: "When you're ready, move to live trading with AI analysis, signals, and risk controls already in your corner.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-panel py-24 lg:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="glow-orb -right-32 top-0 h-72 w-72 bg-cyan-glow/10 animate-orb" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-cyan-glow">
              <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
              Simple By Design
              <span className="h-px w-8 bg-gradient-to-r from-cyan-glow to-electric-500" />
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              How It Works
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/60 sm:text-base">
              No complicated setup, no steep learning curve. You can be practicing with virtual funds the same day
              you sign up.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-16">
          {/* connecting line */}
          <span
            className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-electric-600 via-cyan-glow to-electric-600 lg:block"
            aria-hidden="true"
          />
          <div className="grid gap-5 sm:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} className="h-full">
                <div className="group relative flex h-full flex-col items-center text-center">
                  <span className="relative z-10 grid h-16 w-16 place-items-center rounded-2xl border border-electric-500/40 bg-panel-2 text-cyan-glow transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-electric-600 group-hover:to-cyan-glow group-hover:text-white group-hover:shadow-[0_12px_32px_-8px_rgba(34,211,238,0.6)]">
                    <s.icon className="h-7 w-7" />
                  </span>
                  <span className="mt-2 text-xs font-bold tracking-[0.2em] text-electric-400">STEP {i + 1}</span>
                  <div className="glass-tile mt-5 w-full flex-1 p-6 transition-all duration-300 group-hover:border-electric-400/40">
                    <h3 className="font-display text-lg font-bold text-white">{s.title}</h3>
                    <p className="mx-auto mt-2.5 max-w-[260px] text-sm leading-relaxed text-white/55">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={200}>
          <div className="mt-14 flex flex-col items-center gap-5 text-center">
            <Link href="/#signup" className="btn-primary">
              Create Your Free Account
            </Link>
            <p className="text-xs leading-relaxed text-white/45">
              Registration is free. No credit card needed.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
