"use client";

import { useEffect, useRef } from "react";
import { media } from "@/lib/media";

/**
 * Silent looping video that only downloads and plays while it is on screen.
 * Shows its poster frame for reduced-motion users and before it loads.
 */
export function LoopVideo({ name, className = "", eager = false }: { name: string; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          void v.play().catch(() => { /* autoplay blocked: poster stays */ });
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={className}
      src={media(`/media/${name}.mp4`)}
      poster={media(`/media/${name}.jpg`)}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    />
  );
}
