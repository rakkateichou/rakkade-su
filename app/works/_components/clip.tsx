"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** A silent recording that plays while it is on screen. Click to pause it. */
export default function Clip({
  name,
  width,
  height,
  caption,
}: {
  name: string;
  width: number;
  height: number;
  caption: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const source = useRef<Promise<string> | null>(null);
  const stopped = useRef(false);
  const visible = useRef(false);
  const [playing, setPlaying] = useState(false);

  /**
   * Safari plays a video only from a server that can send it in parts, and
   * Cloudflare's asset hosting can't. So the whole file is fetched first.
   */
  const play = useCallback(async () => {
    const video = ref.current;
    if (!video) return;
    if (!source.current) {
      source.current = fetch(`/works/${name}.mp4`)
        .then((response) => response.blob())
        .then((blob) => URL.createObjectURL(blob));
      video.src = await source.current;
    }
    await source.current;
    if (!stopped.current && visible.current) await video.play();
  }, [name]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (!entry.isIntersecting) video.pause();
        // If it can't play, the still picture and the play button stay.
        else if (!stopped.current) play().catch(() => {});
      },
      { threshold: 0.3 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      source.current?.then(URL.revokeObjectURL, () => {});
      source.current = null;
    };
  }, [play]);

  const toggle = () => {
    stopped.current = playing;
    if (playing) ref.current?.pause();
    else play().catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${playing ? "Pause" : "Play"} the recording: ${caption}`}
      className="relative block w-full cursor-pointer"
    >
      <video
        ref={ref}
        poster={`/works/${name}.webp`}
        width={width}
        height={height}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-auto w-full"
      />
      {!playing && (
        <span className="bg-ink/80 absolute top-1/2 left-1/2 -translate-1/2 p-3">
          <svg
            viewBox="0 0 6 9"
            shapeRendering="crispEdges"
            className="h-6 fill-white"
            aria-hidden="true"
          >
            <path d="M0 0h2v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-2z" />
          </svg>
        </span>
      )}
    </button>
  );
}
