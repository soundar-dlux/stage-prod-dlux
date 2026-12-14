
"use client";

import React from "react";
import Image from "next/image";
import HorizontalLine from "@/src/components/WB-Component/Line/HorizontalLine";

export default function WhyDlux() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-white px-5 py-12 sm:px-8 sm:py-14 lg:px-[120px] lg:py-[60px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-[72px]">

          {/* Left Image */}
          <div className="relative w-full">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-[1.15/1]">
              <Image
                src="https://images.ctfassets.net/pj0maraabon4/55IyGhJ5cpkpDCpAXGyBvX/b214819a66393790aadc2f417b46d039/Dlux_why_1.svg"
                alt="DLUX Bynder implementation and digital asset management"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="relative flex flex-col items-start">

            {/* Heading */}
            <div className="relative mb-6 sm:mb-7">
              {/* Decorative Orange Gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-7 -z-10 h-16 w-16 rounded-full bg-[radial-gradient(circle,_rgba(254,120,12,0.35)_0%,_rgba(254,57,8,0.15)_45%,_transparent_75%)] blur-xl sm:-right-12 sm:-top-10 sm:h-24 sm:w-24 lg:-right-14 lg:-top-12 lg:h-28 lg:w-28"
              />

              <h2 className="relative z-10 text-3xl font-bold leading-tight tracking-tight text-brand-black sm:text-4xl lg:text-[44px] lg:leading-[1.2]">
                Why{" "}
                <span className="bg-gradient-to-r from-subGradientText-from to-subGradientText-to bg-clip-text text-transparent">
                  DLUX
                </span>
              </h2>
            </div>

            {/* Description */}
            <div className="max-w-[620px]">
              <p className="text-base leading-7 text-gray-600 sm:text-[17px] sm:leading-[30px]">
                Choosing the right implementation partner matters as much as
                choosing the platform. Our work across APAC means we understand
                how global brand standards need to flex for local markets,
                languages and regulations, and we design the DAM to handle both.
                Combined with a structured method and integration planning from
                day one, that gives your Bynder program a foundation built around
                how your teams actually work.
              </p>
            </div>

            {/* Bottom Accent Line */}
          </div>

        </div>
        <HorizontalLine className="mt-[40px]" />
      </div>

    </section>
  );
}
