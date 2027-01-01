import Link from "next/link";

const tools = [
  { name: "AI Market Analysis", href: "/ai-market-analysis" },
  { name: "Smart Trading Signals", href: "/trading-signals" },
  { name: "Risk Management", href: "/risk-management" },
  { name: "Free Demo Account", href: "/demo-account" },
  { name: "Global Markets", href: "/markets" },
];

export default function ToolsStrip({ active }: { active: string }) {
  return (
    <div className="border-b border-white/10 bg-panel">
      <div className="container-x">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-4">
          <span className="mr-2 shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
            Platform Tools
          </span>
          {tools.map((t) => {
            const isActive = t.href === active;
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-transparent bg-gradient-to-r from-electric-600 to-cyan-glow text-white shadow-[0_4px_16px_-4px_rgba(34,211,238,0.5)]"
                    : "border-white/15 text-white/65 hover:border-electric-400/50 hover:text-white"
                }`}
              >
                {t.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
