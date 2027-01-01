import Link from "next/link";

/* Immediate Connect wordmark + mark, inline SVG so it stays crisp at any size */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ic-mark" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3b82f6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#ic-mark)" />
      <rect x="2" y="2" width="44" height="44" rx="13" fill="rgba(4,7,14,0.25)" />
      {/* lightning bolt connecting two nodes */}
      <path d="M27 9 16 27h7l-3 12 12-19h-8l3-11z" fill="#fff" />
      <circle cx="35" cy="13" r="3" fill="#fbbf24" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="Immediate Connect home page">
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-tight text-white">
          Immediate<span className="text-cyan-glow"> Connect</span>
        </span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-white/40">
          AI Trading Platform
        </span>
      </span>
    </Link>
  );
}
