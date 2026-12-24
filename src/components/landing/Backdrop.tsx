import Clip from "./Clip";
import type { Backdrop as Spec } from "@/content/landing/types";

/** Photo or silent video that fills its parent. */
const Backdrop = ({ back, eager }: { back: Spec; eager?: boolean }) => (
  <div className={`ld-back${back.flip ? " is-flip" : ""}`} style={{ "--focus": back.focus || "50% 50%" } as React.CSSProperties}>
    {back.video ? <Clip src={back.video} poster={back.src} label="" /> : <img src={back.src} alt="" loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} />}
  </div>
);

export default Backdrop;
