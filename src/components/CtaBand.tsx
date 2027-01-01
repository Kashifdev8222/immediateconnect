import Link from "next/link";
import Reveal from "@/components/Reveal";

type CtaBandProps = {
  title: string;
  sub: string;
  ctaText: string;
  ctaHref?: string;
  note?: string;
};

export default function CtaBand({ title, sub, ctaText, ctaHref = "/#signup", note }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-ink py-20 lg:py-24">
      <div className="container-x relative">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[28px] bg-gradient-to-br from-electric-700 via-electric-600 to-cyan-glow px-6 py-14 text-center shadow-[0_24px_64px_-16px_rgba(34,211,238,0.4)] sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
              aria-hidden="true"
            />
            <div className="glow-orb -right-16 -top-16 h-56 w-56 bg-white/25" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">{sub}</p>
              <Link
                href={ctaHref}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(4,7,14,0.8)]"
              >
                {ctaText}
              </Link>
              {note && <p className="mt-6 text-xs leading-relaxed text-white/70">{note}</p>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
