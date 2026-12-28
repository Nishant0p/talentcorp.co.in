import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SkipForward } from 'lucide-react';

const MOBILE_VIDEO_SRC = '/utsav-2026/preloader-mobile.mp4';
const DESKTOP_VIDEO_SRC = '/utsav-2026/preloader-desktop.mp4';
const SAFETY_TIMEOUT_MS = 20000;

const getIsPortrait = () => {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768 || window.innerHeight > window.innerWidth;
};

export default function UtsavPreloader({ onFinish }) {
  const [videoSrc, setVideoSrc] = useState(() => (getIsPortrait() ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC));
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  const videoRef = useRef(null);
  const exitingRef = useRef(false);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const triggerExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setIsExiting(true);

    window.setTimeout(() => {
      if (typeof onFinishRef.current === 'function') {
        onFinishRef.current();
      }
    }, 650);
  }, []);

  // Lock page scroll while preloader is active
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Keep source aligned with viewport orientation if resized before playback finishes
  useEffect(() => {
    const handleResize = () => {
      const nextSrc = getIsPortrait() ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;
      setVideoSrc((prev) => (prev === nextSrc ? prev : nextSrc));
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // Attempt autoplay and guard with a safety timeout so visitors are never stuck
  useEffect(() => {
    const safetyTimer = window.setTimeout(triggerExit, SAFETY_TIMEOUT_MS);

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If autoplay is blocked on a restricted device, let the user proceed or fallback cleanly
          triggerExit();
        });
      }
    }

    return () => {
      window.clearTimeout(safetyTimer);
    };
  }, [videoSrc, triggerExit]);

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl || !videoEl.duration || !Number.isFinite(videoEl.duration)) return;
    setProgress(Math.min(100, (videoEl.currentTime / videoEl.duration) * 100));
  };

  return (
    <motion.div
      role="status"
      aria-label="Loading TSPL Group UTSAV 2026"
      initial={{ opacity: 1, y: 0 }}
      animate={isExiting ? { opacity: 0, y: '-100%' } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[#07142c]"
    >
      {/* Subtle loading placeholder before first video frame paints */}
      {!isVideoReady && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 bg-[#07142c] px-6 text-center">
          <div className="rounded-3xl bg-white px-6 py-4 shadow-2xl shadow-blue-950/60">
            <img
              src="/utsav-2026/utsav-2026-logo.png"
              alt="TSPL Group UTSAV 2026"
              className="h-20 w-auto object-contain sm:h-28"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-orange-500" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-blue-100/80">
              Loading UTSAV 2026...
            </span>
          </div>
        </div>
      )}

      {/* Responsive Preloader Video: Portrait (Motion-export-of-1) on mobile, Landscape (Motion-export-of-8) on desktop */}
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setIsVideoReady(true)}
        onPlaying={() => setIsVideoReady(true)}
        onTimeUpdate={handleTimeUpdate}
        onEnded={triggerExit}
        onError={triggerExit}
        className={`h-full w-full object-contain transition-opacity duration-500 sm:object-cover ${
          isVideoReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={triggerExit}
        className="absolute right-4 top-4 z-30 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#07142c]/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-orange-400 hover:bg-orange-500 active:scale-95 sm:right-6 sm:top-6 sm:px-5 sm:py-2.5"
      >
        Skip Intro
        <SkipForward className="h-3.5 w-3.5" />
      </button>

      {/* Subtle Bottom Progress Bar */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-1 bg-white/15">
        <div
          className="h-full bg-gradient-to-r from-[#006bb8] via-orange-500 to-amber-400 transition-[width] duration-150 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}
