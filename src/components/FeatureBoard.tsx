import type { ReactNode } from "react";

/* Themed glass dashboard visual used on feature pages.
   A glass card with an icon tile, a headline metric, and stat chips. */

type Chip = { label: string; value?: string; tone?: "green" | "cyan" | "amber" | "red" };

const toneClass: Record<string, string> = {
  green: "text-signal",
  cyan: "text-cyan-glow",
  amber: "text-gold",
  red: "text-danger",
};

export default function FeatureBoard({
  icon,
  metric,
  metricLabel,
  chips,
}: {
  icon: ReactNode;
  metric: string;
  metricLabel: string;
  chips: Chip[];
}) {
  return (
    <div className="relative mx-auto w-full max-w-[480px]" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-electric-600/25 via-transparent to-cyan-glow/20 blur-2xl" />

      <div className="glass-card relative p-6 shadow-2xl shadow-black/50 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-electric-600 to-cyan-glow text-white shadow-[0_8px_24px_-6px_rgba(34,211,238,0.55)]">
            {icon}
          </span>
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow animate-pulse-soft" />
            AI Active
          </span>
        </div>

        <div className="mt-6">
          <p className="tabular font-display text-3xl font-bold text-white sm:text-4xl">{metric}</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">{metricLabel}</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {chips.slice(0, 4).map((c) => (
            <div key={c.label} className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">{c.label}</p>
              <p className={`mt-1.5 text-sm font-bold ${toneClass[c.tone || "cyan"] || "text-white"}`}>
                {c.value ?? "On"}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-floaty glass-tile absolute -right-3 -top-4 hidden px-4 py-2.5 text-xs font-semibold text-white shadow-xl sm:block md:-right-8">
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
        Updated just now
      </div>
    </div>
  );
}
