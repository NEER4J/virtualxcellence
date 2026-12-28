"use client";
import { useUi } from "@/i18n/client";
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/site/Icons";
import { photoInfo } from "@/components/site/Photo";

/**
 * Silent looping background video with a pause button. Stays still for people who prefer reduced motion.
 * `src` is the name without size or ending: <src>-1280.mp4 for computers and <src>-720.mp4 for phones.
 * The still shows at once. The video starts downloading well before it scrolls into view.
 */
const Clip = ({ src, poster, label, eager }: { src: string; poster: string; label: string; eager?: boolean }) => {
  const ui = useUi();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const still = photoInfo(poster);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let paused = false;
    const fetchNow = () => {
      if (video.preload === "auto") return;
      video.preload = "auto";
      if (video.readyState === 0) video.load();
    };
    const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { fetchNow(); near.disconnect(); } }, { rootMargin: "1400px 0px" });
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) video.play().catch(() => undefined);
      else video.pause();
    }, { threshold: 0.1 });
    const remember = () => { paused = video.dataset.stopped === "true"; };
    video.addEventListener("pause", remember);
    near.observe(video);
    seen.observe(video);
    return () => {
      near.disconnect();
      seen.disconnect();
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
      <video ref={ref} poster={still ? still.file(1080) : poster} style={still?.preview} muted loop playsInline preload={eager ? "auto" : "none"} aria-label={label || undefined} aria-hidden={label ? undefined : true} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src={`${src}-720.mp4`} type="video/mp4" media="(max-width: 767px)" />
        <source src={`${src}-1280.mp4`} type="video/mp4" />
      </video>
      <button type="button" className="lp-clip-btn" onClick={toggle} aria-label={playing ? ui.clip.pause : ui.clip.play}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </>
  );
};

export default Clip;
