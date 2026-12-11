import type { Metadata } from "next";
import ImageLRComponenets, { ImageLRComponents } from "@/src/components/ui/WB-Components/imageLRComponenets";
import HeroBanner from "@/src/components/sections/platform/adobe/adobe-aep/Hero";
import CapabilitiesSection from "@/src/components/sections/platform/adobe/adobe-aep/Capabilities";
import SolutionsSection from "@/src/components/sections/platform/adobe/adobe-aep/Solutions";
import { BringItToLifeSection } from "@/src/components/sections/platform/adobe/adobe-aep/BringItToLife";
import { WhyChooseDluxSection } from "@/src/components/sections/platform/adobe/adobe-aep/WhyChooseDlux";
import { AepCtaSection } from "@/src/components/sections/platform/adobe/adobe-aep/AepCtaSection";
import { AepFaqSection } from "@/src/components/sections/platform/adobe/adobe-aep/AepFaqSection";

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
            <HeroBanner />

            {/* Section 1: Image Left Condition with Dual-Color Title & Custom Button */}
            <ImageLRComponents
                imagePosition="left"
                title="Why AEP"
                highlightText="AEP"
                highlightColor="text-brand-primary"
                description={[
                    "Customer data lives everywhere: websites, mobile apps, CRM systems, commerce platforms, and marketing tools. Left disconnected, that data creates blind spots and inconsistent experiences. Adobe Experience Platform (AEP) solves this by unifying customer data into one real-time system, giving teams the clarity to make faster decisions and deliver personalized experiences at every touchpoint.",
                    "At DLUX Tech, we help businesses put that platform to work. Our experienced Adobe experts have experience in different areas and can help you build a system that scales.",
                ]}
                imageSrc="https://images.ctfassets.net/pj0maraabon4/105QVVrIOcFvcEdkO8zEvM/ea38f9b01554660e8ec384e79d9236d7/Why_AEP-Image.svg"
                imageAlt="Adobe Analytics Dashboard Showcase"
                primaryCta={{
                    text: "Talk to our Adobe Experts",
                    href: "#contact",
                }}
                bgVariant="white"
            />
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
