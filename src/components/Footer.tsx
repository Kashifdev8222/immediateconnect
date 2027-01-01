import Link from "next/link";
import Logo from "@/components/Logo";

const toolLinks = [
  { name: "AI Market Analysis", href: "/ai-market-analysis" },
  { name: "Smart Trading Signals", href: "/trading-signals" },
  { name: "Risk Management", href: "/risk-management" },
  { name: "Free Demo Account", href: "/demo-account" },
  { name: "Global Markets", href: "/markets" },
];

const quickLinks = [
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Live Market Data", href: "/#live-markets" },
  { name: "Security And Trust", href: "/#security" },
  { name: "Reviews", href: "/#reviews" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/contact" },
];

const legalLinks = [
  { name: "Terms And Conditions", href: "/terms-and-conditions" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Risk Disclosure", href: "/risk-disclosure" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-panel">
      {/* top glow line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-500/70 to-transparent"
        aria-hidden="true"
      />
      <div className="glow-orb left-1/2 top-0 h-64 w-[560px] -translate-x-1/2 -translate-y-1/2 bg-electric-600/10" aria-hidden="true" />

      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
            The AI trading platform that puts analysis, signals, risk controls, and a free demo account in one place,
            so you can learn the markets and trade with a plan.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              Platform Online
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow" />
              Support 24/7
            </span>
          </div>
        </div>

        <nav aria-label="Platform tools">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">Platform Tools</p>
          <ul className="mt-5 space-y-3">
            {toolLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-cyan-glow">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">Quick Links</p>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.name}>
                <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-cyan-glow">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">Legal</p>
          <ul className="mt-5 space-y-3">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-cyan-glow">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/60">© 2027 Immediate Connect. All rights reserved.</p>
          <p className="max-w-2xl text-xs leading-relaxed text-white/60">
            Risk warning: trading involves substantial risk and you can lose part or all of your capital. Immediate
            Connect tools provide information and educational content only, not financial advice. Past performance
            never guarantees future results.
          </p>
        </div>
      </div>
    </footer>
  );
}
