
"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play, ArrowRight, X, AlertCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import InfoNotice from "@/src/components/WB-Component/InfoNotice";

interface VideoItem {
  id: string;
  title: string;
  linkText?: string;
  videoUrl: string;
  videoType: "youtube" | "vimeo" | "mp4";
  thumbnailUrl: string;
}

const CONTACT_HREF = "/contact"; // Verify against your actual route.

const videoItems: VideoItem[] = [
  {
    id: "boomi",
    title: "Integrating Bynder with Boomi",
    linkText: "Watch the video",
    videoUrl: "", // Add the actual video URL.
    videoType: "youtube",
    thumbnailUrl:
      "https://images.ctfassets.net/pj0maraabon4/6lAe2wFHdlXBXlNWWBMTX3/9edced075ecc8e7abf4efd78be3df4e4/Thumb_7_1.jpg",
  },
  {
    id: "compliance-agent",
    title: "Implementing Bynder with the Brand Compliance Agent",
    linkText: "Watch the video",
    videoUrl: "", // Add the actual video URL.
    videoType: "youtube",
    thumbnailUrl:
      "https://images.ctfassets.net/pj0maraabon4/7yVRJ6hpudFnexILRFhoMl/e86d096aa94f9fd8d44b481fde3a8208/Thumb-Sri.png",
  },
];

function getVideoEmbedUrl(video: VideoItem): string | null {
  if (!video.videoUrl.trim()) return null;

  try {
    const url = new URL(video.videoUrl);

    if (video.videoType === "youtube") {
      const allowedHosts = [
        "youtube.com",
        "www.youtube.com",
        "youtu.be",
        "www.youtube-nocookie.com",
      ];

      if (!allowedHosts.includes(url.hostname)) return null;

      let videoId = "";

      if (url.hostname === "youtu.be") {
        videoId = url.pathname.split("/").filter(Boolean)[0] || "";
      } else {
        videoId =
          url.searchParams.get("v") ||
          url.pathname.split("/").filter(Boolean).pop() ||
          "";
      }

      if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return null;

      return `https://www.youtube-nocookie.com/embed/${videoId}`;
    }

    if (video.videoType === "vimeo") {
      if (
        !["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(
          url.hostname
        )
      ) {
        return null;
      }

      const videoId = url.pathname.split("/").filter(Boolean).pop();

      if (!videoId || !/^\d+$/.test(videoId)) return null;

      return `https://player.vimeo.com/video/${videoId}`;
    }

    if (video.videoType === "mp4") {
      if (
        url.protocol !== "https:" ||
        !url.pathname.toLowerCase().endsWith(".mp4")
      ) {
        return null;
      }

      return url.href;
    }

    return null;
  } catch {
    return null;
  }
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

  const activeVideoUrl = activeVideo
    ? getVideoEmbedUrl(activeVideo)
    : null;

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
      className="relative mt-[30px] mb-[60px] bg-white"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl md:text-5xl">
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
            const hasValidUrl = Boolean(getVideoEmbedUrl(video));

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
                <div className="relative flex min-h-[190px] w-full items-center justify-center overflow-hidden bg-[#FFF0E8] sm:w-[46%]">

                  {!failedThumbnails.includes(video.id) ? (
                    <Image
                      src={video.thumbnailUrl}
                      alt={`${video.title} video thumbnail`}
                      fill
                      sizes="(max-width: 640px) 100vw, 46vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={() => {
                        setFailedThumbnails((previous) =>
                          previous.includes(video.id)
                            ? previous
                            : [...previous, video.id]
                        );
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#FFF0E8] to-[#FFD9C5]">
                      <Play className="h-12 w-12 text-[#FF500D]/40" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-black/30" />

                  {/* Play Button */}
                  <div className="absolute bottom-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#FF500D] shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-tr group-hover:from-[#FF3B00] group-hover:to-[#FF771C] group-hover:text-white">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </div>

                  {!hasValidUrl && (
                    <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
                      Video coming soon
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex w-full flex-col justify-center p-6 sm:w-[54%] sm:p-8">
                  <h3 className="mb-4 text-base font-bold leading-snug text-[#111111] transition-colors duration-200 group-hover:text-[#FF500D] sm:text-lg">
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
          className="flex w-full items-center justify-center pt-[30px]"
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
            className="relative w-full max-w-3xl rounded-2xl bg-white p-5 shadow-2xl outline-none sm:p-8"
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
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">

              {activeVideoUrl && !playbackError ? (
                activeVideo.videoType === "mp4" ? (
                  <video
                    key={activeVideo.id}
                    src={activeVideoUrl}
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
                    src={`${activeVideoUrl}?autoplay=1`}
                    title={activeVideo.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="eager"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                )
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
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

            {/* Contact CTA */}
            <div className="mt-5 flex justify-center">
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
