import type { Metadata } from "next";
import HeroBanner from "@/src/components/sections/platform/adobe/adobe-aep/Hero";
import { WhyAepSection } from "@/src/components/sections/platform/adobe/adobe-aep/WhyAep";
import CapabilitiesSection from "@/src/components/sections/platform/adobe/adobe-aep/Capabilities";
import SolutionsSection from "@/src/components/sections/platform/adobe/adobe-aep/Solutions";
import { BringItToLifeSection } from "@/src/components/sections/platform/adobe/adobe-aep/BringItToLife";
import { WhyChooseDluxSection } from "@/src/components/sections/platform/adobe/adobe-aep/WhyChooseDlux";
import { AepCtaSection } from "@/src/components/sections/platform/adobe/adobe-aep/AepCtaSection";
import { AepFaqSection } from "@/src/components/sections/platform/adobe/adobe-aep/AepFaqSection";
import SmoothScroll from "@/src/components/WB-Component/SmoothScroll";

export const metadata: Metadata = {
    title: "Adobe Experience Platform (AEP) Services & Implementation | DLUX Tech",
    description:
        "DLUX Tech, an Adobe Solution Partner, delivers AEP consulting and implementation. Unify customer data and personalise every journey in real time",
    keywords: [
        "Adobe Experience Platform",
        "AEP implementation",
        "AEP consulting",
        "Adobe Solution Partner",
        "Real-Time CDP",
        "Adobe Journey Optimizer",
        "Customer Journey Analytics",
        "GenStudio",
        "Adobe Experience Cloud",
        "Adobe Customer Data Platform",
        "AEP cost",
        "AEP pricing",
        "Customer Experience Platform",
        "Data-driven personalization stack",
        "RTCDP",
        "CJA",
        "AJO"
    ],
    alternates: {
        canonical: "https://dluxtech.com/platform/adobe/aep",
    },

};

export default function AdobeAnalytics() {
    return (
        <main className="min-h-screen">
            <SmoothScroll />
            <HeroBanner />

            {/* Section 1: Image Left Condition with Dual-Color Title & Custom Button */}
            <WhyAepSection />
            {/* AEP Capabilities Section */}
            <CapabilitiesSection />


            {/* Section: The Solution Behind Real-Time Experiences (using WbCard) */}
            <SolutionsSection />

            {/* Section: How We Bring It To Life (Image Space Empty) */}
            <BringItToLifeSection />

            {/* Section: Why Clients Choose DLUX as their Adobe Partner */}
            <WhyChooseDluxSection />

            {/* Section: Ready to build the right Adobe Experience Platform foundation? */}
            <AepCtaSection />

            {/* Section: FAQ's */}
            <AepFaqSection />
        </main>
    );
}
