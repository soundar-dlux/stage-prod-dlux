"use client";

import { useEffect } from "react";
import { Linkedin, ExternalLink } from "lucide-react";
import { resolveSafeMedia } from "@/src/lib/security/content-urls";

interface VideoModalProps {
  isOpen: boolean;
  videoUrl?: string;
  onClose: () => void;
  linkedinCompact?: boolean;
}

export default function CommonVideoModal({
  isOpen,
  videoUrl,
  onClose,
  linkedinCompact = false,
}: VideoModalProps) {
  /* ✅ Hook always runs — condition handled inside */
  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  /* ✅ Early return AFTER hook */
  if (!isOpen) return null;

  const media = resolveSafeMedia(videoUrl, { autoplay: true });
  const videoDetails = media?.kind === "embed" ? media : null;
  const directMediaUrl = media?.kind === "direct" ? media.mediaUrl : null;
  const isLinkedIn = videoDetails?.type === "linkedin";
  const isYouTube = videoDetails?.type === "youtube";
  const embedSrc =
    isLinkedIn && videoDetails && linkedinCompact
      ? `${videoDetails.embedUrl}?compact=1`
      : videoDetails?.embedUrl;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Video modal"
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-[90%] md:w-[800px] bg-black rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close video modal"
          className="absolute top-3 right-3 z-10 bg-white/20 hover:bg-white/40
          text-white rounded-full w-9 h-9 flex items-center justify-center
          transition"
        >
          ✕
        </button>

        {/* Video */}
        <div className="w-full aspect-video bg-black">
          {embedSrc ? (
            <iframe
              src={embedSrc}
              title={isYouTube ? "YouTube Video Player" : "LinkedIn Video Player"}
              scrolling="no"
              className="w-full h-full border-0 overflow-hidden"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : directMediaUrl ? (
            <video
              src={directMediaUrl}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="w-full h-full"
            />
          ) : (
            <div className="flex w-full h-full items-center justify-center text-sm text-white/70">
              Video source is unavailable or unsupported.
            </div>
          )}
        </div>

        {/* LinkedIn Fallback Watch Button */}
        {isLinkedIn && videoDetails && (
          <div className="flex justify-between items-center bg-black/95 border-t border-white/10 px-4 py-3">
            <span className="text-[11px] text-white/70 hidden sm:inline">
              If the video is blocked by cookies/security, watch directly on LinkedIn:
            </span>
            <a
              href={videoDetails.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#0077b5] hover:bg-[#006297] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-300 shadow-md hover:scale-[1.02] ml-auto"
            >
              <Linkedin className="h-3.5 w-3.5" />
              Watch on LinkedIn
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}

        {/* YouTube Fallback Watch Button */}
        {isYouTube && videoDetails && (
          <div className="flex justify-between items-center bg-black/95 border-t border-white/10 px-4 py-3">
            <span className="text-[11px] text-white/70 hidden sm:inline">
              If the video player shows a configuration error, watch directly on YouTube:
            </span>
            <a
              href={videoDetails.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#ff0000] hover:bg-[#cc0000] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-300 shadow-md hover:scale-[1.02] ml-auto animate-pulse"
            >
              Watch on YouTube
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}