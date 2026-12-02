
"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import NavCTAButton from "../Buttons/CTA/NavCta";

export interface WbCardProps {
  /** Optional icon rendered above the title */
  icon?: React.ReactNode;

  /** Main category / badge title */
  title?: React.ReactNode;
  titleClassName?: string;

  /** Subtitle / headline */
  subtitle?: React.ReactNode;

  /** Body description */
  description?: React.ReactNode;
  descriptionClassName?: string;

  /** CTA settings */
  buttonText?: string;
  buttonHref?: string;
  onButtonClick?: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;

  /** Card click */
  onCardClick?: (e: React.MouseEvent<HTMLDivElement>) => void;

  showButton?: boolean;
  showDots?: boolean;
  topRightContent?: React.ReactNode;
  buttonIcon?: React.ReactNode;

  cardBackground?: string;

  /** Card dimensions */
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
  angle?: number;
  opacity?: number;

  /** Spacing */
  gap?: string;
  paddingTop?: string;
  paddingRight?: string;
  paddingBottom?: string;
  paddingLeft?: string;

  /** Border settings */
  borderWidth?: string;
  borderColor?: string;

  /** Running border animation */
  animatedBorder?: boolean;
  borderAnimationDuration?: number;

  /** Additional styling */
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Top-right Decorative 5-Dots Cluster
 */
function DecorativeDots() {
  return (
    <svg
      width="70"
      height="70"
      viewBox="0 0 70 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none pointer-events-none flex-shrink-0"
    >
      <defs>
        <linearGradient
          id="orangeDotGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FF6800" />
          <stop offset="100%" stopColor="#FF3000" />
        </linearGradient>
      </defs>

      <circle cx="16" cy="14" r="10" fill="url(#orangeDotGrad)" />
      <circle cx="56" cy="16" r="5.5" fill="url(#orangeDotGrad)" />
      <circle cx="38" cy="34" r="6" fill="url(#orangeDotGrad)" />
      <circle cx="16" cy="46" r="5.5" fill="url(#orangeDotGrad)" />
      <circle cx="60" cy="38" r="6" fill="url(#orangeDotGrad)" />
    </svg>
  );
}

export function WbCard({
  icon,
  title = "RT CDP",
  titleClassName,

  subtitle = title === "RT CDP" ? (
    <>
      Real-Time
      <br />
      CDP
    </>
  ) : undefined,

  description = "Unify known andanonymous data into real-time customer profiles for activation across channels.",
  descriptionClassName,

  buttonText = "Read More",
  buttonHref,
  onButtonClick,
  onCardClick,

  showButton = true,
  showDots = true,
  topRightContent,
  buttonIcon,
  cardBackground,

  width = 400,
  height = 350,
  borderRadius = "20px",
  angle = 0,
  opacity = 1,

  gap = "20px",
  paddingTop = "30px",
  paddingRight = "40px",
  paddingBottom = "30px",
  paddingLeft = "40px",

  borderWidth = "3px",
  borderColor = "#FF7B54",

  animatedBorder = false,
  borderAnimationDuration = 4,

  className = "",
  style = {},
  children,
}: WbCardProps) {
  const widthVal =
    typeof width === "number" ? `${width}px` : width;

  const heightVal =
    typeof height === "number" ? `${height}px` : height;

  const ButtonContent = (
    <motion.div
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="
        group inline-flex items-center gap-2
        px-6 py-2.5 rounded-full
        bg-gradient-to-r from-[#FF6800] via-[#FF5000] to-[#FF3000]
        text-white font-medium text-sm sm:text-base tracking-wide
        shadow-md shadow-[#FF3000]/20
        hover:shadow-lg hover:shadow-[#FF3000]/35
        transition-all duration-300 cursor-pointer select-none
      "
    >
      <span>{buttonText}</span>

      {buttonIcon || (
        <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </motion.div>
  );

  // Original gradient border logic - unchanged
  const isGradientBorder =
    !borderColor ||
    borderColor === "gradient" ||
    borderColor === "#FF7B54";

  const innerBg = cardBackground
    ? cardBackground.includes("gradient")
      ? cardBackground
      : `linear-gradient(${cardBackground}, ${cardBackground})`
    : "linear-gradient(#ffffff, #ffffff)";

  const borderStyles: React.CSSProperties = isGradientBorder
    ? {
        border: `${borderWidth} solid transparent`,
        backgroundImage: `${innerBg}, linear-gradient(131.12deg, #FFFFFF -0.61%, #E13207 126.86%)`,
        backgroundOrigin: "border-box",
        backgroundClip: "padding-box, border-box",
      }
    : {
        borderWidth,
        borderColor,
        borderStyle: "solid",
        ...(cardBackground ? { background: cardBackground } : {}),
      };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={onCardClick}
      style={
        {
          width: widthVal,
          maxWidth: "100%",
          height: heightVal,
          borderRadius,
          transform: angle !== 0 ? `rotate(${angle}deg)` : undefined,
          opacity,
          gap,
          paddingTop,
          paddingRight,
          paddingBottom,
          paddingLeft,

          boxShadow:
            "0 10px 30px -5px rgba(255, 80, 0, 0.07), 0 4px 15px rgba(0, 0, 0, 0.02)",

          // Animation configuration
          "--wb-running-width": borderWidth,
          "--wb-running-duration": `${borderAnimationDuration}s`,

          ...borderStyles,
          ...style,
        } as React.CSSProperties
      }
      className={`
        relative bg-white flex flex-col justify-between overflow-hidden flex-shrink-0
        box-border transition-all duration-300
        ${animatedBorder ? "wb-running-border" : ""}
        ${onCardClick ? "cursor-pointer" : ""}
        ${className}
      `}
    >
      {/* TOP SECTION */}
      <div className="flex items-start justify-between w-full gap-2">
        <div className="flex flex-col">
          {icon && <div className="mb-4 sm:mb-6">{icon}</div>}

          {title && (
            <h3
              className={
                titleClassName ||
                "bg-gradient-to-r from-subGradientText-from to-subGradientText-to bg-clip-text text-transparent font-extrabold text-2xl sm:text-[32px] leading-none mb-[26px] tracking-tight uppercase"
              }
            >
              {title}
            </h3>
          )}

          {subtitle && (
            <h4 className="text-black font-bold text-xl sm:text-[24px] leading-tight tracking-tight mt-3">
              {subtitle}
            </h4>
          )}
        </div>

        {/* RIGHT GRAPHIC / DOTS */}
        {topRightContent ? (
          <div className="flex-shrink-0">
            {topRightContent}
          </div>
        ) : (
          showDots && <DecorativeDots />
        )}
      </div>

      {/* MIDDLE SECTION */}
      {description && (
        <p
          className={
            descriptionClassName ||
            "text-[#666666] text-xs sm:text-[14px] leading-relaxed font-normal max-w-[310px]"
          }
        >
          {description}
        </p>
      )}

      {children}

      {/* BOTTOM SECTION */}
      {showButton && (
        <div className="flex items-center justify-start pt-1">
          {buttonHref ? (
            <a
              href={buttonHref}
              onClick={onButtonClick}
              className="inline-block no-underline"
            >
              {ButtonContent}
            </a>
          ) : (
            <NavCTAButton
              type="button"
              onClick={onButtonClick}
              className="inline-block bg-transparent border-none p-0 cursor-pointer focus:outline-none"
            >
              {ButtonContent}
            </NavCTAButton>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default WbCard;
