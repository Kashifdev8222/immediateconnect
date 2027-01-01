import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FeatureBoard from "@/components/FeatureBoard";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow, IconFlask } from "@/components/icons";

export const metadata: Metadata = {
  title: "Free Demo Account | Practice Trading With Virtual Funds",
  description:
    "Practice trading with virtual funds in realistic market conditions with the Immediate Connect free demo account. Make beginner mistakes on fake money, not real money.",
  keywords: [
    "demo trading account",
    "free demo account",
    "paper trading",
    "practice trading without risk",
    "virtual trading",
    "Immediate Connect",
  ],
  alternates: { canonical: "https://immediateconnect.biz/demo-account" },
};

const whatYouGet = [
  "A virtual balance to trade with from day one",
  "Realistic price moves so practice feels like the real thing",
  "Full access to analysis, signals, and risk tools while you practice",
  "Progress stats that show what's working and what isn't",
];

const steps = [
  {
    n: "01",
    title: "Create Your Free Account",
    text: "Sign up in minutes. No deposit, no credit card, no strings attached.",
  },
  {
    n: "02",
    title: "Get Your Virtual Funds",
    text: "Your practice balance is ready the moment you log in. Start trading right away.",
  },
  {
    n: "03",
    title: "Trade Like It's Real",
    text: "Use the same charts, tools, and risk rules you'd use with real money. Build the habit properly.",
  },
  {
    n: "04",
    title: "Review Your Results",
    text: "Track your wins, losses, and decisions. The stats tell you where to improve next.",
  },
];

const benefits = [
  {
    title: "Build Habits Without Fear",
    text: "Fear and greed distort decisions. Without real money on the line, you build calm, repeatable habits first.",
  },
  {
    title: "Test Strategies For Free",
    text: "Run any idea through the demo before you trade it live. Bad ideas die cheap here.",
  },
  {
    title: "Learn The Platform Properly",
    text: "Make every button mistake on the demo account, so your first real trade runs smoothly.",
  },
  {
    title: "Find Your Edge Slowly",
    text: "There's no rush. Practice until your results are consistent, then move at your own pace.",
  },
];

const faqs = [
  {
    q: "Is Demo Trading The Same As Real Trading?",
    a: "Almost. Prices move realistically, but with no real money at stake, emotions like fear and greed aren't the same. It's still the safest way to learn.",
  },
  {
    q: "Can I Reset My Virtual Balance?",
    a: "Yes. You can reset your demo account whenever you want and start a fresh run.",
  },
  {
    q: "Do I Need To Deposit Anything?",
    a: "No, and we'll never ask. The demo account exists so you can learn without risking a single dollar.",
  },
];

export default function DemoAccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 04"
        title={
          <>
            Free Demo <span className="gradient-text">Account</span>
          </>
        }
        sub="Practice with virtual funds in realistic market conditions. Make every beginner mistake on fake money, so your real account never has to."
        ctaText="Start Practicing Free"
        ctaHref="/#signup"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={
          <FeatureBoard
            icon={<IconFlask className="h-7 w-7" />}
            metric="$10,000"
            metricLabel="Virtual Balance · Ready To Trade"
            chips={[
              { label: "Virtual Funds", value: "Instant", tone: "green" },
              { label: "Real Prices", value: "Simulated", tone: "cyan" },
              { label: "Real Risk", value: "None", tone: "green" },
              { label: "Reset", value: "Anytime", tone: "amber" },
            ]}
          />
        }
      />
      <ToolsStrip active="/demo-account" />

      <section className="border-t border-white/10 bg-panel py-24 text-white lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-cyan-glow">
              <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
              What You Get
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              A Risk-Free Way To Learn The Markets
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
              Every pilot logs simulator hours before flying passengers. Traders deserve the same. The Immediate
              Connect demo account is your flight simulator for the markets.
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
                From Signup To First Virtual Trade In Four Steps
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
                Why Practice Comes First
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
              <Link href="/markets" className="group inline-flex items-center gap-3 text-sm font-bold text-cyan-glow transition-colors hover:text-white">
                Next tool: Global Markets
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
                Demo Account Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Your First Trade Shouldn't Cost You Real Money"
        sub="Open your free Immediate Connect account and start practicing with virtual funds today."
        ctaText="Start Practicing Free"
        note="Simulated trading does not involve real money and cannot fully replicate live market conditions."
      />
    </>
  );
}
