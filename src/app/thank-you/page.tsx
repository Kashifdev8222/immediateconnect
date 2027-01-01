import type { Metadata } from "next";
import Link from "next/link";
import { IconCheck } from "@/components/icons";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://immediateconnect.biz/thank-you" },
};

export default function ThankYouPage() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-ink">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="glow-orb left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 bg-electric-600/15" aria-hidden="true" />

      <div className="container-x relative py-36 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-electric-600 to-cyan-glow text-white shadow-[0_12px_40px_-8px_rgba(34,211,238,0.6)]">
          <IconCheck className="h-8 w-8" />
        </span>
        <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">Thank You</h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/65">
          We have your details. Our team will contact you shortly to set up your account.
        </p>
        <Link href="/" className="btn-primary mt-9">
          Back To Home
        </Link>
      </div>
    </section>
  );
}
