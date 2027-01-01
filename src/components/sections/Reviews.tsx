import Reveal from "@/components/Reveal";
import ReviewsCarousel from "@/components/ReviewsCarousel";

export default function Reviews() {
  return (
    <section id="reviews" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-panel py-24 lg:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-cyan-glow">
              <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
              What Traders Say
              <span className="h-px w-8 bg-gradient-to-r from-cyan-glow to-electric-500" />
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              What Traders Say About Immediate Connect
            </h2>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="glass-card relative mx-auto mt-14 max-w-4xl px-6 py-12 sm:px-14 sm:py-16">
            <div className="glow-orb left-1/2 top-0 h-40 w-96 -translate-x-1/2 -translate-y-1/2 bg-electric-600/15" aria-hidden="true" />
            <div className="relative">
              <ReviewsCarousel />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
