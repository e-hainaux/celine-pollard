"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    const loadVideo = () => {
      if (!video) return;

      video.src = "/video/video-test.mp4";
      video.load();

      video.play().catch(() => {
        // La lecture automatique peut être bloquée par le navigateur.
      });
    };

    if (document.readyState === "complete") {
      loadVideo();
    } else {
      window.addEventListener("load", loadVideo, { once: true });
    }

    return () => {
      window.removeEventListener("load", loadVideo);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      poster="../logo-p.svg"
      aria-hidden="true"
    />
  );
}
