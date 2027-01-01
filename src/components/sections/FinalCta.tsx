import Reveal from "@/components/Reveal";
import { IconFlask, IconLock, IconHeadset } from "@/components/icons";

const chips = [
  { icon: IconFlask, label: "Free demo account" },
  { icon: IconLock, label: "No credit card needed" },
  { icon: IconHeadset, label: "24/7 support" },
];

export default function FinalCta() {
  return (
    <section id="start" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-ink py-24 lg:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(ellipse 55% 50% at 50% 45%, rgba(59,130,246,0.14), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="glow-orb -left-24 top-16 h-80 w-80 bg-electric-600/20 animate-orb" aria-hidden="true" />
      <div className="glow-orb -right-24 bottom-0 h-96 w-96 bg-cyan-glow/15 animate-orb" style={{ animationDelay: "-7s" }} aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="glass-card relative mx-auto max-w-4xl overflow-hidden px-6 py-16 text-center sm:px-14 lg:py-20">
            {/* inner top glow */}
            <div className="glow-orb left-1/2 top-0 h-48 w-[480px] -translate-x-1/2 -translate-y-1/2 bg-electric-600/25" aria-hidden="true" />
            {/* corner circuit accents */}
            <svg className="pointer-events-none absolute left-0 top-0 hidden h-36 w-64 md:block" viewBox="0 0 256 144" fill="none" aria-hidden="true">
              <path d="M0 36 H64 L96 68 H180" stroke="rgba(96,165,250,0.35)" strokeWidth="1.5" />
              <path d="M0 96 H44 L76 128 H140" stroke="rgba(96,165,250,0.35)" strokeWidth="1.5" />
              <circle cx="180" cy="68" r="5" fill="#22d3ee" opacity="0.8" />
              <circle cx="140" cy="128" r="5" fill="#3b82f6" opacity="0.8" />
            </svg>
            <svg className="pointer-events-none absolute bottom-0 right-0 hidden h-36 w-64 rotate-180 md:block" viewBox="0 0 256 144" fill="none" aria-hidden="true">
              <path d="M0 36 H64 L96 68 H180" stroke="rgba(96,165,250,0.35)" strokeWidth="1.5" />
              <path d="M0 96 H44 L76 128 H140" stroke="rgba(96,165,250,0.35)" strokeWidth="1.5" />
              <circle cx="180" cy="68" r="5" fill="#22d3ee" opacity="0.8" />
              <circle cx="140" cy="128" r="5" fill="#3b82f6" opacity="0.8" />
            </svg>

            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow justify-center text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                Ready When You Are
                <span className="h-px w-8 bg-gradient-to-r from-cyan-glow to-electric-500" />
              </p>
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-[52px] xl:leading-[1.1]">
                Your First Trade Shouldn't Cost You{" "}
                <span className="gradient-text">Real Money</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                Open your free Immediate Connect account today. Practice with virtual funds, learn from AI insights,
                and move to live trading only when you feel ready.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {chips.map((c) => (
                  <span
                    key={c.label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white/70"
                  >
                    <c.icon className="h-4 w-4 text-cyan-glow" />
                    {c.label}
                  </span>
                ))}
              </div>

              <div className="mt-10">
                <a
                  href="https://vectorai360.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Create Your Free Account on the trading platform"
                  className="btn-primary !px-10 !py-4 text-base"
                >
                  Create Your Free Account
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              <p className="mt-7 text-xs leading-relaxed text-white/50">
                Trading involves risk and you can lose part or all of your capital. Nothing on Immediate Connect is
                financial advice.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
