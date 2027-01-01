import { IconLock, IconGlobe, IconFlask, IconHeadset } from "@/components/icons";

const items = [
  { icon: IconLock, title: "Encrypted", sub: "TLS 1.3 protected" },
  { icon: IconGlobe, title: "Global Markets", sub: "Crypto, forex & more" },
  { icon: IconFlask, title: "Free Demo", sub: "Virtual funds included" },
  { icon: IconHeadset, title: "24/7 Support", sub: "Real humans, anytime" },
];

export default function TrustBar() {
  return (
    <div className="relative border-b border-white/10 bg-ink py-8">
      <div className="container-x grid grid-cols-2 gap-6 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-electric-500/30 bg-electric-500/10 text-cyan-glow">
              <it.icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-white">{it.title}</span>
              <span className="mt-0.5 block text-xs text-white/50">{it.sub}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
