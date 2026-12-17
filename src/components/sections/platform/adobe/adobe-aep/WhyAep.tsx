
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import HorizontalLine from "@/src/components/WB-Component/Line/HorizontalLine";

export function WhyAepSection() {
  return (
    <section className="relative w-full bg-white py-10 font-sans">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">

          {/* Left Image */}
          <div className="relative flex w-full items-center justify-center overflow-hidden">
            <Image
              src="https://images.ctfassets.net/pj0maraabon4/105QVVrIOcFvcEdkO8zEvM/ea38f9b01554660e8ec384e79d9236d7/Why_AEP-Image.svg"
              alt="Adobe Analytics Dashboard Showcase"
              width={650}
              height={500}
              priority
              className="h-auto w-full max-w-[600px] object-contain"
              unoptimized
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col items-start">
            <HorizontalLine className="mb-4 lg:relative lg:-top-[100px] lg:mb-0" />

            <h2 className="mb-5 text-3xl font-bold leading-tight text-black sm:text-4xl lg:text-5xl">
              Why{" "}
              <span className="text-brand-primary">
                AEP
              </span>
            </h2>

            <div className="space-y-5 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              <p>
                Customer data lives everywhere: websites, mobile apps, CRM
                systems, commerce platforms, and marketing tools. Left
                disconnected, that data creates blind spots and inconsistent
                experiences. Adobe Experience Platform (AEP) solves this by
                unifying customer data into one real-time system, giving teams
                the clarity to make faster decisions and deliver personalized
                experiences at every touchpoint.
              </p>

              <p>
                At DLUX Tech, we help businesses put that platform to work.
                Our experienced Adobe experts have experience in different
                areas and can help you build a system that scales.
              </p>
            </div>

            {/* CTA */}
            <Link
              href="#contact"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-brand-primary px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-brand-primary/20"
            >
              Talk to our Adobe Experts
            </Link>
          </div>

        </div>
        <HorizontalLine className="mt-[20px]" />
      </div>
    </section>
  );
}

export default WhyAepSection;
