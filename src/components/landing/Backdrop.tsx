import { preload } from "react-dom";
import Photo, { photoInfo } from "@/components/site/Photo";
import type { Backdrop as Spec } from "@/content/landing/types";
import Clip from "./Clip";

/** Pictures that would look wrong as a mirror image, because they show writing or a skyline people know. */
const fixed = /\/(code|riyadh|toronto|delhi|briefing|clouds)/;

/** Photo or silent video that fills its parent. `eager` is for the one at the top of a page. */
const Backdrop = ({ back, eager }: { back: Spec; eager?: boolean }) => {
  // The still is the first thing people see, so it goes ahead of the video.
  if (eager && back.video) preload(photoInfo(back.src)?.file(1080) || back.src, { as: "image", fetchPriority: "high" });
  return (
    <div className={`ld-back${back.flip ? " is-flip" : ""}${fixed.test(back.src) ? " is-fixed" : ""}`} style={{ "--focus": back.focus || "50% 50%" } as React.CSSProperties}>
      {back.video ? <Clip src={back.video} poster={back.src} label="" eager={eager} /> : <Photo src={back.src} eager={eager} />}
    </div>
  );
};

export default Backdrop;
