"use client";
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/site/Icons";

/** Silent looping background video with a pause button. Stays still for people who prefer reduced motion. */
const Clip = ({ src, poster, label }: { src: string; poster: string; label: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let paused = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) video.play().catch(() => undefined);
      else video.pause();
    }, { threshold: 0.2 });
    const remember = () => { paused = video.dataset.stopped === "true"; };
    video.addEventListener("pause", remember);
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", remember);
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    video.dataset.stopped = String(!video.paused);
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  };

  return (
    <>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label || undefined} aria-hidden={label ? undefined : true} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className="lp-clip-btn" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </>
  );
};

export default Clip;
