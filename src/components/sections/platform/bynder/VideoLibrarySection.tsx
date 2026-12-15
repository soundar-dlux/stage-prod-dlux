
"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play, ArrowRight, X, AlertCircle, ExternalLink, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import InfoNotice from "@/src/components/WB-Component/InfoNotice";
import {
  parseLinkedInVideo,
  parseYouTubeVideo,
  getSafeDirectVideoUrl,
} from "@/src/lib/security/content-urls";

interface VideoItem {
  id: string;
  title: string;
  linkText?: string;
  /** Accepts a LinkedIn embed URL, LinkedIn post URL, full <iframe src="..."> snippet, YouTube/Vimeo URL, or HTTPS MP4 URL. */
  videoUrl: string;
  videoType?: "linkedin" | "youtube" | "vimeo" | "mp4";
  thumbnailUrl: string;
}

type ResolvedVideoSource =
  | {
    kind: "linkedin";
    embedUrl: string;
    watchUrl: string;
    isCompact: boolean;
  }
  | {
    kind: "youtube" | "vimeo";
    embedUrl: string;
  }
  | {
    kind: "mp4";
    mediaUrl: string;
  };

const CONTACT_HREF = "/contact-us";

const videoItems: VideoItem[] = [
  {
    id: "boomi",
    title: "Integrating Bynder with Boomi",
    linkText: "Watch the video",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7513934746947629056?compact=1",
    videoType: "linkedin",
    thumbnailUrl:
      "https://images.ctfassets.net/pj0maraabon4/6lAe2wFHdlXBXlNWWBMTX3/9edced075ecc8e7abf4efd78be3df4e4/Thumb_7_1.jpg",
  },
  {
    id: "compliance-agent",
    title: "Implementing Bynder with the Brand Compliance Agent",
    linkText: "Watch the video",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7506374004857921537?compact=1",
    videoType: "linkedin",
    thumbnailUrl:
      "https://images.ctfassets.net/pj0maraabon4/7yVRJ6hpudFnexILRFhoMl/e86d096aa94f9fd8d44b481fde3a8208/Thumb-Sri.png",
  },
];

function extractIframeSrc(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return "";

  // Support pasting the full LinkedIn <iframe> embed snippet directly
  const iframeMatch = trimmed.match(/<iframe\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i);
  if (iframeMatch?.[1]) {
    return iframeMatch[1].replace(/&amp;/g, "&").trim();
  }

  return trimmed;
}

function resolveLinkedInSource(candidateUrl: string): ResolvedVideoSource | null {
  const details = parseLinkedInVideo(candidateUrl);
  if (!details) return null;

  try {
    const parsed = new URL(candidateUrl);
    const isCompact = parsed.searchParams.get("compact") === "1";
    const isCollapsed = parsed.searchParams.get("collapsed") === "1";

    let embedUrl = details.embedUrl;
    if (isCompact) {
      embedUrl = `${details.embedUrl}?compact=1`;
    } else if (isCollapsed) {
      embedUrl = `${details.embedUrl}?collapsed=1`;
    }

    return {
      kind: "linkedin",
      embedUrl,
      watchUrl: details.watchUrl,
      isCompact,
    };
  } catch {
    return {
      kind: "linkedin",
      embedUrl: details.embedUrl,
      watchUrl: details.watchUrl,
      isCompact: false,
    };
  }
}

function resolveVimeoSource(candidateUrl: string): ResolvedVideoSource | null {
  try {
    const url = new URL(candidateUrl);
    if (url.protocol !== "https:") return null;
    if (!["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(url.hostname)) {
      return null;
    }

    const videoId = url.pathname.split("/").filter(Boolean).pop();
    if (!videoId || !/^\d+$/.test(videoId)) return null;

    return {
      kind: "vimeo",
      embedUrl: `https://player.vimeo.com/video/${videoId}?autoplay=1`,
    };
  } catch {
    return null;
  }
}

function resolveVideoSource(video: VideoItem): ResolvedVideoSource | null {
  const candidateUrl = extractIframeSrc(video.videoUrl);
  if (!candidateUrl) return null;

  if (video.videoType === "linkedin") {
    return resolveLinkedInSource(candidateUrl);
  }

  if (video.videoType === "youtube") {
    const yt = parseYouTubeVideo(candidateUrl, true);
    if (yt) return { kind: "youtube", embedUrl: yt.embedUrl };
  }

  if (video.videoType === "vimeo") {
    const vimeo = resolveVimeoSource(candidateUrl);
    if (vimeo) return vimeo;
  }

  if (video.videoType === "mp4") {
    const directUrl = getSafeDirectVideoUrl(candidateUrl);
    if (directUrl) return { kind: "mp4", mediaUrl: directUrl };
  }

  // Fallback auto-detection so pasted LinkedIn/YouTube/Vimeo/MP4 links work even if videoType wasn't updated
  const linkedIn = resolveLinkedInSource(candidateUrl);
  if (linkedIn) return linkedIn;

  const youtube = parseYouTubeVideo(candidateUrl, true);
  if (youtube) return { kind: "youtube", embedUrl: youtube.embedUrl };

  const vimeo = resolveVimeoSource(candidateUrl);
  if (vimeo) return vimeo;

  const directUrl = getSafeDirectVideoUrl(candidateUrl);
  if (directUrl) return { kind: "mp4", mediaUrl: directUrl };

  return null;
}

export default function VideoLibrarySection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.2,
  });

  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [failedThumbnails, setFailedThumbnails] = useState<string[]>([]);
  const [playbackError, setPlaybackError] = useState(false);

  const activeSource = activeVideo ? resolveVideoSource(activeVideo) : null;

  const closeModal = () => {
    setActiveVideo(null);
    setPlaybackError(false);
  };

  const openVideo = (video: VideoItem) => {
    setPlaybackError(false);
    setActiveVideo(video);
  };

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleEscape);

    modalRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeVideo]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[linear-gradient(180.82deg,#FFFFFF_0.71%,#FE3908_1031.19%)] py-[30px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="text-[32px] md:text-[34px] lg:text-[48px] font-extrabold tracking-tight text-[#111111]">
            Bynder Implementation{" "}
            <span className="bg-gradient-to-r from-subGradientText-from to-subGradientText-to bg-clip-text text-transparent">
              Video Library
            </span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#555555] sm:text-lg">
            Our Video Vault holds walkthroughs of how we approach common
            Bynder implementation scenarios, from integrating with an
            enterprise integration platform to configuring brand
            compliance checks.
          </p>
        </motion.div>

        {/* Video Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:gap-8 lg:grid-cols-2">
          {videoItems.map((video, index) => {
            const hasValidUrl = Boolean(resolveVideoSource(video));

            return (
              <motion.button
                key={video.id}
                type="button"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                onClick={() => openVideo(video)}
                aria-label={`${video.linkText || "Watch the video"}: ${video.title}`}
                className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#FCE6D8] bg-white text-left shadow-[0_4px_25px_rgba(255,80,13,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(255,80,13,0.12)] sm:flex-row sm:rounded-[28px]"
              >
                {/* Thumbnail */}
                <div className="relative flex aspect-[263/190] w-full shrink-0 items-center justify-center overflow-hidden bg-white sm:w-[263px]">
                  <div className="relative h-full w-full overflow-hidden">
                    {!failedThumbnails.includes(video.id) ? (
                      <Image
                        src={video.thumbnailUrl}
                        alt={`${video.title} video thumbnail`}
                        fill
                        sizes="(max-width: 639px) 100vw, 263px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={() => {
                          setFailedThumbnails((previous) =>
                            previous.includes(video.id)
                              ? previous
                              : [...previous, video.id]
                          );
                        }}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FFF0E8] to-[#FFD9C5]">
                        <Play className="h-12 w-12 text-[#FF500D]/40" />
                      </div>
                    )}

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-black/30" />

                    {/* Play Button */}
                    <div className="absolute bottom-3 right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#FF500D] shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-tr group-hover:from-[#FF3B00] group-hover:to-[#FF771C] group-hover:text-white">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </div>

                    {/* Video Coming Soon */}
                    {!hasValidUrl && (
                      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
                        Video coming soon
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex w-full flex-col justify-center p-5 sm:w-[52%] sm:p-6 lg:w-[50%]">
                  <h3 className="mb-3 text-base font-bold leading-snug text-[#111111] transition-colors duration-200 group-hover:text-[#FF500D] lg:text-[17px]">
                    {video.title}
                  </h3>

                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF500D] transition-all group-hover:gap-2">
                    <span>{video.linkText || "Watch the video"}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Information Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex w-full items-center justify-center pt-8 sm:pt-[30px]"
        >
          <InfoNotice
            message="Can't find what you need? If your situation is different, our team can walk you through how we would approach it."
            highlightedText="Can't find what you need?"
            className="!w-fit !mx-auto"
          />
        </motion.div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={closeModal}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            tabIndex={-1}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl outline-none sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-3 top-3 z-10 rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800 sm:right-4 sm:top-4"
              aria-label="Close video modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Video Title */}
            <h3
              id="video-modal-title"
              className="mb-5 pr-10 text-lg font-bold text-[#111111] sm:text-xl"
            >
              {activeVideo.title}
            </h3>

            {/* Video Player */}
            <div
              className={`relative w-full overflow-hidden rounded-xl ${activeSource?.kind === "linkedin"
                ? activeSource.isCompact
                  ? "h-[415px] bg-black"
                  : "h-[460px] bg-white sm:h-[540px]"
                : "aspect-video bg-black"
                }`}
            >
              {activeSource && !playbackError ? (
                activeSource.kind === "mp4" ? (
                  <video
                    key={activeVideo.id}
                    src={activeSource.mediaUrl}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    onError={() => setPlaybackError(true)}
                    className="h-full w-full"
                  >
                    Your browser does not support HTML video playback.
                  </video>
                ) : (
                  <iframe
                    key={activeVideo.id}
                    src={activeSource.embedUrl}
                    title={activeVideo.title}
                    scrolling="no"
                    className="h-full w-full overflow-hidden border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="eager"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                )
              ) : (
                <div className="flex h-full flex-col items-center justify-center bg-black p-6 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF3B00] to-[#FF771C] text-white">
                    {playbackError ? (
                      <AlertCircle className="h-7 w-7" />
                    ) : (
                      <Play className="ml-1 h-6 w-6 fill-white" />
                    )}
                  </div>

                  <p className="text-base font-semibold text-white">
                    {playbackError
                      ? "Unable to play this video."
                      : "Video content is currently unavailable."}
                  </p>

                  <p className="mt-2 max-w-md text-sm text-gray-300">
                    {playbackError
                      ? "Please try again later or contact our team for assistance."
                      : `Our team can provide a walkthrough of ${activeVideo.title}.`}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {activeSource?.kind === "linkedin" && (
                <a
                  href={activeSource.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0077B5]/30 bg-[#0077B5]/10 px-5 py-3 text-sm font-semibold text-[#0077B5] transition hover:bg-[#0077B5] hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  Watch on LinkedIn
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                href={CONTACT_HREF}
                onClick={closeModal}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF500D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E0440B]"
              >
                Request Full Walkthrough
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
