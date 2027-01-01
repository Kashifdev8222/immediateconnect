import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FeatureBoard from "@/components/FeatureBoard";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow, IconGauge } from "@/components/icons";

export const metadata: Metadata = {
  title: "Risk Management | Protect Your Capital On Every Trade",
  description:
    "Immediate Connect risk management tools help you size positions, set stops, and track exposure, so one bad trade can't turn into a bad month.",
  keywords: [
    "trading risk management",
    "position sizing",
    "stop loss planning",
    "risk management tools",
    "Immediate Connect",
    "capital protection trading",
  ],
  alternates: { canonical: "https://immediateconnect.biz/risk-management" },
};

const whatYouGet = [
  "A position size planner based on the risk you choose per trade",
  "Stop loss planning with clear levels before you ever enter",
  "An exposure tracker across all your open positions",
  "Risk-reward checks before you confirm any entry",
];

const steps = [
  {
    n: "01",
    title: "Set Your Risk Budget",
    text: "Decide the maximum you're willing to lose on any single trade. Most traders pick a small, fixed percentage.",
  },
  {
    n: "02",
    title: "Size Every Position",
    text: "The planner calculates your position size from your risk budget automatically. No mental math.",
  },
  {
    n: "03",
    title: "Place Your Stops",
    text: "Define your stop level before entry, so the worst case is known before the trade begins.",
  },
  {
    n: "04",
    title: "Review And Adjust",
    text: "Check your total exposure regularly and adjust as markets and your account change.",
  },
];

const benefits = [
  {
    title: "Small Losses Keep You In The Game",
    text: "Traders fail by blowing up accounts, not by losing small, planned amounts. Risk tools keep losses survivable.",
  },
  {
    title: "Stops Remove Panic Decisions",
    text: "When your exit is planned in advance, you never have to decide what to do in the middle of a panic.",
  },
  {
    title: "Know Your Total Exposure",
    text: "Five small positions can add up fast. The tracker shows your real combined risk at all times.",
  },
  {
    title: "No Single Trade Can Sink You",
    text: "A planned position size means one bad trade hurts a little, never everything.",
  },
];

const faqs = [
  {
    q: "What Is A Risk Budget?",
    a: "It's the maximum amount you're willing to lose on one trade, usually a small percentage of your account. It's the number that decides your position size.",
  },
  {
    q: "Do Risk Tools Guarantee I Won't Lose?",
    a: "No. Every trade can lose, and stops can be hit in fast markets. Risk tools control how much you lose, which is what keeps you trading another day.",
  },
  {
    q: "Is Risk Management Only For Pros?",
    a: "Opposite. Beginners need it most, because early losses are what push most people out of trading for good.",
  },
];

export default function RiskManagementPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 03"
        title={
          <>
            Risk <span className="gradient-text">Management</span>
          </>
        }
        sub="Plan the downside before you chase the upside. Immediate Connect risk tools help you size positions, set stops, and keep one bad trade from becoming a bad month."
        ctaText="Start Managing Risk"
        ctaHref="/#signup"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={
          <FeatureBoard
            icon={<IconGauge className="h-7 w-7" />}
            metric="1% Risk"
            metricLabel="Per-Trade Risk Budget"
            chips={[
              { label: "Stop Level", value: "Planned", tone: "green" },
              { label: "Position Size", value: "Auto", tone: "cyan" },
              { label: "Max Loss", value: "Capped", tone: "green" },
              { label: "Exposure", value: "Tracked", tone: "amber" },
            ]}
          />
        }
      />
      <ToolsStrip active="/risk-management" />

      <section className="border-t border-white/10 bg-panel py-24 text-white lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-cyan-glow">
              <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
              What You Get
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              A Risk Plan Behind Every Trade
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
              Winning traders are boring about risk. They know their stop, their size, and their worst case before the
              trade ever opens. Our tools make that discipline effortless.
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
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                How It Works
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Four Steps To A Protected Trade
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-4xl gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="text-center">
                  <span className="font-display text-5xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(34,211,238,0.5)]">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{s.title}</h3>
                  <p className="mx-auto mt-2.5 max-w-[240px] text-sm leading-relaxed text-white/60">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-panel py-24 text-white lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                Why It Matters
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Why Risk Comes Before Returns
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 90}>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-electric-600 to-cyan-glow text-white">
                    <IconCheck className="h-5 w-5" />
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
              <Link href="/demo-account" className="group inline-flex items-center gap-3 text-sm font-bold text-cyan-glow transition-colors hover:text-white">
                Next tool: Free Demo Account
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink py-24 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                Quick Answers
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Risk Management Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Protect Your Capital Before You Chase Returns"
        sub="Open your free Immediate Connect account and put a real risk plan behind every trade."
        ctaText="Start Managing Risk"
        note="Risk tools control losses, they don't prevent them. Trading involves risk."
      />
    </>
  );
}
