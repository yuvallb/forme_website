"use client";

import { Play } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { cn } from "cn";

const VIDEO_SRC = "/videos/for_web_9_16.mp4";
const POSTER_SRC = "/videos/for_web_9_16-poster.jpg";

export function CampaignVideo({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showOverlay, setShowOverlay] = useState(true);

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setShowOverlay(false);
    void video.play();
  }, []);

  return (
    <div
      className={cn(
        "relative mx-auto aspect-video w-full max-w-2xl overflow-hidden rounded-2xl bg-muted shadow-sm ring-1 ring-border/60",
        className,
      )}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-contain"
        controls={!showOverlay}
        playsInline
        preload="metadata"
        poster={POSTER_SRC}
        onPlay={() => setShowOverlay(false)}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
      {showOverlay ? (
        <button
          type="button"
          onClick={play}
          className="absolute inset-0 flex items-center justify-center bg-cover bg-center transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          style={{ backgroundImage: `url(${POSTER_SRC})` }}
          aria-label="נגן סרטון הקמפיין"
        >
          <span className="absolute inset-0 bg-primary/15 transition-colors hover:bg-primary/25" />
          <span
            className="relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-background/80 sm:size-20"
            aria-hidden
          >
            <Play className="ms-1 size-8 fill-current sm:size-10" />
          </span>
        </button>
      ) : null}
    </div>
  );
}