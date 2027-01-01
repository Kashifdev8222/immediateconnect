import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Ticker from "@/components/Ticker";
import TrustBar from "@/components/TrustBar";
import WhatIs from "@/components/sections/WhatIs";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import LiveMarkets from "@/components/sections/LiveMarkets";
import WhyUs from "@/components/sections/WhyUs";
import Security from "@/components/sections/Security";
import Reviews from "@/components/sections/Reviews";
import FaqSection from "@/components/sections/FaqSection";
import SignupSection from "@/components/sections/SignupSection";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  alternates: { canonical: "https://immediateconnect.biz/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <TrustBar />
      <WhatIs />
      <Features />
      <HowItWorks />
      <LiveMarkets />
      <WhyUs />
      <Security />
      <Reviews />
      <FaqSection />
      <SignupSection />
      <FinalCta />
    </>
  );
}
