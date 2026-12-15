
import React from "react";
import Image from "next/image";
import HorizontalLine from "../../Line/HorizontalLine";

export interface ProcessStep {
  number: string;
  title: string;
  subtitle?: string;
  description: string;
}

interface ServiceProcessProps {
  title: string;
  highlightText?: string;
  description: string;
  steps: ProcessStep[];
  imageSrc: string;
  imageAlt?: string;
  className?: string;
}

export default function ServiceProcess({
  title,
  highlightText,
  description,
  steps,
  imageSrc,
  imageAlt = "Service process illustration",
  className = "",
}: ServiceProcessProps) {
  return (
    <div
      className={`${className}`}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">

        {/* Main Content */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <div className="w-full">
            <h2 className="mb-4 text-[32px] md:text-[34px] lg:text-[48px] font-extrabold leading-tight tracking-tight text-black">
              {highlightText && (
                <span className="bg-gradient-to-r from-subGradientText-from to-subGradientText-to bg-clip-text text-transparent">
                  {highlightText}
                </span>
              )}
              {highlightText && " "}
              {title}
            </h2>

            <p className="max-w-[520px] text-[15px] leading-relaxed text-[#555555] sm:text-[16px]">
              {description}
            </p>

            {/* Process Steps */}
            <div className="mt-8 space-y-0">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="grid grid-cols-[36px_1fr] items-start gap-3 border-t border-[#EAEAEA] py-5 sm:py-6"
                >
                  <span className="text-[13px] font-bold text-[#333333] sm:text-[14px]">
                    {step.number}
                  </span>

                  <p className="text-[13px] leading-relaxed text-[#555555] sm:text-[14px]">
                    <span className="font-semibold bg-gradient-to-r from-subGradientText-from to-subGradientText-to bg-clip-text text-transparent">
                      {step.title}:
                    </span>{" "}

                    {step.subtitle && (
                      <span className="font-semibold text-[#222222]">
                        {step.subtitle}{" "}
                      </span>
                    )}

                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative flex w-full items-center justify-center">
            <div className="relative w-full max-w-[460px] sm:max-w-[500px]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={700}
                height={1000}
                className="h-auto w-full object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 460px"
                priority
              />
            </div>
          </div>

        </div>

        {/* Full Width Horizontal Line */}
        <div className="mt-10 sm:mt-12 lg:mt-[60px] w-full">
          <HorizontalLine />
        </div>

      </div>
    </div>
  );
}
