import BynderOverview from "@/src/components/sections/platform/bynder/BynderOverview";
import BynderServicesSection from "@/src/components/sections/platform/bynder/BynderServicesSection";
import HeroBanner from "@/src/components/sections/platform/bynder/HeroSection";
import IntegrationOptionsSection from "@/src/components/sections/platform/bynder/IntegrationOptionsSection";
import VideoLibrarySection from "@/src/components/sections/platform/bynder/VideoLibrarySection";
import WhatYouGainSection from "@/src/components/sections/platform/bynder/WhatYouGainSection";
import WhyDlux from "@/src/components/sections/platform/bynder/WhyDlux";
import ConsultationCTA from "@/src/components/WB-Component/Section/ConsultationCTA";
import FAQSection from "@/src/components/WB-Component/Section/FAQ";

// export const metadata: Metadata = {
//     title: "Adobe Analytics | Enterprise Digital Experience Analytics",
//     description:
//         "Unify customer data, measure digital marketing performance, and optimize journeys with AI-powered insights that drive smarter decisions on Adobe Analytics.",
//     keywords: [
//         "Marketing analytics",
//         "Product analytics",
//         "Enterprise analytics platform",
//         "Customer segmentation",
//         "Web analytics",
//         "Advanced analytics",
//         "Analytics platform",
//         "Customer engagement analytics",
//         "Customer Journey Analytics",
//         "Adobe Analytics overview",
//     ],
//     alternates: {
//         canonical: "https://www.dluxtech.com/platform/adobe/adobe-analytics",
//     },
//     openGraph: {
//         title: "Adobe Analytics | Enterprise Digital Experience Analytics",
//         description:
//             "Master your customer journey with an enterprise-grade Adobe Analytics implementation — real-time insights, AI, and clean data that turn analytics into revenue.",
//         url: "https://www.dluxtech.com/platform/adobe/adobe-analytics",
//         siteName: "DLUX",
//         type: "website",
//     },
// };


export default function Bynder() {
  return (
    <main className="min-h-screen bg-white">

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