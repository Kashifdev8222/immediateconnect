import Link from "next/link";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  sub: string;
  ctaText: string;
  ctaHref: string;
  secondaryText?: string;
  secondaryHref?: string;
  visual?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  sub,
  ctaText,
  ctaHref,
  secondaryText,
  secondaryHref,
  visual,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59,130,246,0.14), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="glow-orb -left-24 top-24 h-72 w-72 bg-electric-600/15 animate-orb" aria-hidden="true" />
      <div className="glow-orb -right-24 top-48 h-80 w-80 bg-cyan-glow/10 animate-orb" style={{ animationDelay: "-7s" }} aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 pb-16 pt-36 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-44">
        <div>
          <p className="eyebrow animate-rise text-cyan-glow" style={{ animationDelay: "80ms" }}>
            <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
            {eyebrow}
          </p>
          <h1
            className="animate-rise mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl"
            style={{ animationDelay: "160ms" }}
          >
            {title}
          </h1>
          <p className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg" style={{ animationDelay: "240ms" }}>
            {sub}
          </p>
          <div className="animate-rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "320ms" }}>
            <Link href={ctaHref} className="btn-primary">
              {ctaText}
            </Link>
            {secondaryText && secondaryHref && (
              <Link href={secondaryHref} className="btn-ghost">
                {secondaryText}
              </Link>
            )}
          </div>
        </div>

        <div className="animate-rise" style={{ animationDelay: "220ms" }}>
          {visual}
        </div>
      </div>
    </section>
  );
}
