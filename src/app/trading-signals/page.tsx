import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FeatureBoard from "@/components/FeatureBoard";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow, IconSignal } from "@/components/icons";

export const metadata: Metadata = {
  title: "Smart Trading Signals | Ideas With Reasons, Not Promises",
  description:
    "Immediate Connect trading signals give you clear trade ideas with the reasoning attached. Check the logic yourself and decide with your own judgment. Signals are not advice.",
  keywords: [
    "AI trading signals",
    "trading signals with reasons",
    "crypto signals",
    "stock signals",
    "Immediate Connect",
    "trade ideas AI",
  ],
  alternates: { canonical: "https://immediateconnect.biz/trading-signals" },
};

const whatYouGet = [
  "A direction idea: long, short, or stay out",
  "The reasoning behind it, written in plain words",
  "Key levels to watch for entries and stop planning",
  "A clear label that it's an idea, not advice",
];

const howToUse = [
  {
    title: "Treat Every Signal As A Starting Point",
    text: "A signal is the beginning of your own research, never the end of it.",
  },
  {
    title: "Check The Reasoning Against Your Analysis",
    text: "If you can't explain the logic in your own words, don't take the trade.",
  },
  {
    title: "Plan Your Stop Before You Enter",
    text: "Know exactly where you're wrong before you risk anything.",
  },
  {
    title: "Never Risk Money You Can't Afford To Lose",
    text: "This rule applies to every trade, signal or no signal.",
  },
];

const faqs = [
  {
    q: "Do Signals Guarantee Profits?",
    a: "No. Nothing can guarantee profits in trading. Signals are ideas based on market data, and every idea can lose. Plan accordingly.",
  },
  {
    q: "Are Signals Financial Advice?",
    a: "No. Signals are information and ideas, not personalized advice. Only you can decide what's right for your situation.",
  },
  {
    q: "How Often Do Signals Update?",
    a: "As market conditions change. Some days bring several ideas, some bring none. A quiet day is also useful information.",
  },
];

export default function TradingSignalsPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 02"
        title={
          <>
            Smart Trading <span className="gradient-text">Signals</span>
          </>
        }
        sub="Signal ideas with the reasoning attached. See what the AI sees, check the logic yourself, and decide with your own judgment."
        ctaText="See Sample Signals"
        ctaHref="/#signup"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={
          <FeatureBoard
            icon={<IconSignal className="h-7 w-7" />}
            metric="Long"
            metricLabel="ETH/USD · Signal Idea"
            chips={[
              { label: "Confidence", value: "Moderate", tone: "amber" },
              { label: "Entry Zone", value: "Mapped", tone: "cyan" },
              { label: "Stop Level", value: "Set", tone: "green" },
              { label: "Advice", value: "None", tone: "red" },
            ]}
          />
        }
      />
      <ToolsStrip active="/trading-signals" />

      <div className="border-b border-white/10 bg-panel">
        <div className="container-x flex items-center gap-3 py-4">
          <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-glow animate-pulse-soft" />
          <p className="text-xs leading-relaxed text-white/70">
            Honest note up front: AI signals are ideas, not predictions. Past signals are not a promise of future
            results.
          </p>
        </div>
      </div>

      <section className="border-t border-white/10 bg-panel py-24 text-white lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-cyan-glow">
              <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
              What You Get
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Signal Ideas You Can Actually Evaluate
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
              A signal without reasoning is just a guess with a logo. Every Immediate Connect signal shows its work,
              so you can judge it on the merits.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-6">
              {whatYouGet.map((item) => (
                <li key={item} className="flex items-start gap-4 border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-electric-600 to-cyan-glow text-white">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-white/70 sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink py-24 text-white lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                How To Use Them
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Four Rules For Using Signals Safely
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {howToUse.map((b, i) => (
              <Reveal key={b.title} delay={i * 90}>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-electric-600 to-cyan-glow font-display text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{b.title}</h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">{b.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-14 border-t border-white/10 pt-8">
              <Link href="/risk-management" className="group inline-flex items-center gap-3 text-sm font-bold text-cyan-glow transition-colors hover:text-white">
                Next tool: Risk Management
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-panel py-24 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                Quick Answers
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Trading Signals Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Signals Should Make You Think, Not Obey"
        sub="Open your free Immediate Connect account and see how different transparent signals feel."
        ctaText="Start Free Today"
        note="AI signals are not predictions and not financial advice. Trading involves substantial risk."
      />
    </>
  );
}
