import Reveal from "@/components/Reveal";
import LeadForm from "@/components/LeadForm";
import { IconCheck } from "@/components/icons";

const perks = [
  "Free demo account included",
  "No credit card required",
  "No downloads or installs",
  "Cancel anytime",
];

export default function SignupSection() {
  return (
    <section id="signup" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-panel py-24 lg:py-32">
      <span
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-cyan-glow/70 to-transparent"
        aria-hidden="true"
      />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="glow-orb -right-24 bottom-0 h-80 w-80 bg-electric-600/15 animate-orb" aria-hidden="true" />

      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
        <Reveal>
          <p className="eyebrow text-cyan-glow">
            <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
            Get Started
          </p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
            Create Your Free Account Today
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
            Open your free Immediate Connect account, explore the AI tools, and practice with virtual funds, and move
            to live trading only when you feel ready.
          </p>
          <ul className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2 text-xs font-semibold text-white/60">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-signal/15 text-signal">
                  <IconCheck className="h-3 w-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="glass-card p-6 sm:p-9">
            <LeadForm formName="home-lead-form" heading="Open Your Account In 1 Minute" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
