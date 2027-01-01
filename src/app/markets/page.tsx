import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FeatureBoard from "@/components/FeatureBoard";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow, IconGlobe } from "@/components/icons";

export const metadata: Metadata = {
  title: "Global Markets | Crypto, Forex, Stocks, Indices & More",
  description:
    "Trade crypto, forex, stocks, indices, and commodities from one Immediate Connect dashboard. See which instruments are available in your region.",
  keywords: [
    "crypto trading",
    "forex trading",
    "stock trading",
    "indices trading",
    "commodities trading",
    "global markets",
    "Immediate Connect",
  ],
  alternates: { canonical: "https://immediateconnect.biz/markets" },
};

const markets = [
  {
    title: "Cryptocurrencies",
    text: "Trade popular digital assets like Bitcoin, Ethereum, and Solana. Around-the-clock markets with constant opportunity and constant risk.",
    tag: "24/7",
  },
  {
    title: "Forex",
    text: "The world's largest market by volume. Major, minor, and exotic pairs with tight spreads and deep liquidity.",
    tag: "5 Days/Week",
  },
  {
    title: "Stocks",
    text: "Trade shares of household-name companies from the world's biggest exchanges, all from one dashboard.",
    tag: "Global",
  },
  {
    title: "Indices",
    text: "Take a view on entire economies with index products covering the S&P 500, NASDAQ, FTSE, DAX, and more.",
    tag: "Broad Exposure",
  },
  {
    title: "Commodities",
    text: "Gold, silver, oil, and more: the raw materials that move the world economy, available as tradeable instruments.",
    tag: "Classic Hedge",
  },
];

const faqs = [
  {
    q: "Which Markets Can I Actually Trade?",
    a: "Your dashboard shows exactly which instruments are available in your region. Availability varies by country and regulation, which is normal across the industry.",
  },
  {
    q: "Do I Need Separate Accounts For Different Markets?",
    a: "No. Crypto, forex, stocks, indices, and commodities live in the same Immediate Connect dashboard, with the same analysis and risk tools across all of them.",
  },
  {
    q: "Can I Practice On All These Markets?",
    a: "Yes. The demo account covers the same instrument list as live trading, so you can practice on any market before risking real money.",
  },
];

export default function MarketsPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 05"
        title={
          <>
            Global <span className="gradient-text">Markets</span>
          </>
        }
        sub="Crypto, forex, stocks, indices, and commodities: the world's most popular markets, all in one Immediate Connect dashboard with the same AI tools across every one."
        ctaText="Explore The Markets"
        ctaHref="/#signup"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={
          <FeatureBoard
            icon={<IconGlobe className="h-7 w-7" />}
            metric="5"
            metricLabel="Asset Classes · One Dashboard"
            chips={[
              { label: "Crypto", value: "24/7", tone: "cyan" },
              { label: "Forex", value: "Majors+", tone: "green" },
              { label: "Stocks", value: "Global", tone: "green" },
              { label: "Commodities", value: "Gold, Oil", tone: "amber" },
            ]}
          />
        }
      />
      <ToolsStrip active="/markets" />

      <section className="border-t border-white/10 bg-panel py-24 text-white lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-cyan-glow">
                <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
                Asset Classes
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Five Ways To Trade The World
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                Every asset class has its own rhythm. Immediate Connect gives you the data and tools to trade each
                one with the same disciplined process.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 space-y-5">
            {markets.map((m, i) => (
              <Reveal key={m.title} delay={i * 80}>
                <div className="glass-tile group flex flex-col gap-4 p-7 transition-all duration-300 hover:border-electric-400/40 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric-600/25 to-cyan-glow/15 font-display text-sm font-bold text-cyan-glow">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">{m.title}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/60">{m.text}</p>
                    </div>
                  </div>
                  <span className="shrink-0 self-start rounded-full border border-electric-500/30 bg-electric-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-electric-300 md:self-center">
                    {m.tag}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-14 border-t border-white/10 pt-8">
              <Link href="/ai-market-analysis" className="group inline-flex items-center gap-3 text-sm font-bold text-cyan-glow transition-colors hover:text-white">
                Back to the start: AI Market Analysis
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
                Markets Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="The World's Markets, One Dashboard"
        sub="Open your free Immediate Connect account and explore every market with the same AI tools and risk controls."
        ctaText="Explore The Markets Free"
        note="Instrument availability varies by region. Trading involves substantial risk."
      />
    </>
  );
}
