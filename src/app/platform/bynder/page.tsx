import BynderOverview from "@/src/components/sections/platform/bynder/BynderOverview";
import BynderServicesSection from "@/src/components/sections/platform/bynder/BynderServicesSection";
import HeroBanner from "@/src/components/sections/platform/bynder/HeroSection";
import IntegrationOptionsSection from "@/src/components/sections/platform/bynder/IntegrationOptionsSection";
import VideoLibrarySection from "@/src/components/sections/platform/bynder/VideoLibrarySection";
import WhatYouGainSection from "@/src/components/sections/platform/bynder/WhatYouGainSection";
import WhyDlux from "@/src/components/sections/platform/bynder/WhyDlux";
import ConsultationCTA from "@/src/components/WB-Component/Section/ConsultationCTA";
import FAQSection from "@/src/components/WB-Component/Section/FAQ";
import SmoothScroll from "@/src/components/WB-Component/SmoothScroll";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise Digital Asset Management | Bynder DAM with DLUX ",
  description:
    "DLUX helps enterprises plan, implement, and integrate Bynder DAM, with metadata design, AI-powered search, governance, and adoption support across APAC. ",
  keywords: [
    "Bynder",
    "Bynder DAM",
    "digital asset management",
    "DAM software",
    "Bynder implementation partner",
    "Bynder consulting",
    "DAM implementation",
    "DAM implementation APAC",
    "AI-powered DAM",
    "centralized digital assets",
    "Bynder integration",
    "Bynder Jira integration",
    "Bynder Wrike integration",
    "Bynder Boomi integration",
    "Bynder API",
    "metadata and taxonomy design",
    "content operations",
    "brand asset management",
    "cloud DAM",
  ],
  alternates: {
    canonical: "https://www.dluxtech.com/platform/bynder/",
  },
};


export default function Bynder() {
  return (
    <main className="min-h-screen bg-white">
      <SmoothScroll />
      <HeroBanner />
      <BynderOverview />
      <WhatYouGainSection />
      <BynderServicesSection />
      <IntegrationOptionsSection />
      <WhyDlux />
      <VideoLibrarySection />
      <ConsultationCTA />
      <FAQSection />
    </main>
  );
}