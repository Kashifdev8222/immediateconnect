import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Immediate Connect. Leave your details and our team will contact you to set up your free account.",
  alternates: { canonical: "https://immediateconnect.biz/contact" },
};

export default function ContactPage() {
  return (
    <section className="relative bg-ink">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow-orb -left-24 top-24 h-72 w-72 bg-electric-600/15 animate-orb" aria-hidden="true" />

      <div className="container-x relative grid gap-14 pb-24 pt-36 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:pb-32 lg:pt-44">
        <div>
          <p className="eyebrow text-cyan-glow">
            <span className="h-px w-8 bg-gradient-to-r from-electric-500 to-cyan-glow" />
            Contact Us
          </p>
          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Get In Touch With <span className="gradient-text">Immediate Connect</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/65 sm:text-lg">
            Leave your details and our team will contact you to set up your free account. Questions about the
            platform, your account, or anything else. We're here around the clock.
          </p>
          <div className="mt-9 space-y-4 text-sm text-white/70">
            <p className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              Average response time: under 1 hour
            </p>
            <p className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow" />
              Support available 24/7, every day
            </p>
          </div>
        </div>

        <div className="glass-card p-6 sm:p-9">
          <LeadForm formName="contact-lead-form" heading="Send Us Your Details" submitLabel="Send My Details" />
        </div>
      </div>
    </section>
  );
}
