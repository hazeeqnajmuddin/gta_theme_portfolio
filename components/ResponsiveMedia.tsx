"use client";

import React, { useEffect, useRef, useState } from "react";

interface ResponsiveMediaProps {
  src: string;
  mobileSrc?: string;
  alt: string;
  className?: string;
  draggable?: boolean;
}

export function isVideoUrl(url?: string): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

export default function ResponsiveMedia({
  src,
  mobileSrc,
  alt,
  className = "",
  draggable = false,
}: ResponsiveMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    if (!mobileSrc || typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [mobileSrc]);

  const activeSrc = mobileSrc && isMobile ? mobileSrc : src;
  const isVideo = isVideoUrl(activeSrc);

  useEffect(() => {
    if (!isVideo || !videoRef.current) return;
    const el = videoRef.current;
    el.defaultMuted = true;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  }, [activeSrc, isVideo]);

  if (isVideo) {
    return (
      <video
        ref={videoRef}
        key={activeSrc}
        src={activeSrc}
        aria-label={alt}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        draggable={draggable}
        className={className}
      />
    );
  }

  if (mobileSrc) {
    return (
      <picture>
        <source media="(max-width: 767px)" srcSet={mobileSrc} />
        <img src={src} alt={alt} className={className} draggable={draggable} />
      </picture>
    );
  }

  return <img src={src} alt={alt} className={className} draggable={draggable} />;
}
