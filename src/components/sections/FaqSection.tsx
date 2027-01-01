import Link from "next/link";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";

const faqs = [
  {
    q: "Is Immediate Connect Free To Use?",
    a: "Yes. You can create an account and use the core tools, including the demo account with virtual funds, without paying anything. Any paid options introduced later will always be optional and clearly labeled.",
  },
  {
    q: "Do I Need Trading Experience To Start?",
    a: "No. Immediate Connect is built for beginners and experienced traders alike. Plain-language explanations walk you through each tool, and the demo account lets you learn at your own pace without any pressure.",
  },
  {
    q: "Do AI Signals Guarantee Profits?",
    a: "No. Nothing can. Signals are ideas based on market data, and every idea can lose money. Always check the reasoning, plan your risk, and never trade money you can't afford to lose.",
  },
  {
    q: "Can I Practice Without Risking Real Money?",
    a: "Yes. The free demo account gives you virtual funds to trade in simulated market conditions. It's the safest way to build skill and test ideas before real money is involved.",
  },
  {
    q: "Which Markets Can I Trade?",
    a: "Immediate Connect is built for global traders across popular markets, including crypto, forex, stocks, indices, and commodities. Your dashboard shows exactly which instruments are available in your region.",
  },
  {
    q: "How Does The AI Market Analysis Work?",
    a: "The AI scans price action, trend strength, and momentum across your watchlist, then summarizes what it sees in plain words. It's context for your decisions, not a crystal ball.",
  },
  {
    q: "Is My Data Safe?",
    a: "Yes. Your connection is encrypted, your data is stored securely, and we never sell or share your information with anyone.",
  },
  {
    q: "What Makes Immediate Connect Different?",
    a: "Most platforms chase hype. We focus on the skills that keep traders alive: understanding the markets, practicing without risk, and disciplined risk management, with AI that explains its reasoning in plain words.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="relative scroll-mt-20 border-t border-white/10 bg-ink py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow text-cyan-glow">
              <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
              FAQ
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60 sm:text-base">
              The questions we hear most often, answered without the fine-print games.
            </p>
            <Link href="/#signup" className="btn-primary mt-8">
              Start Free Today
            </Link>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <Faq items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
