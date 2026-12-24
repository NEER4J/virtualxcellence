import { media } from "@/content/media";
import type { ScreenSpec } from "@/content/landing/types";
import Visual from "./Visual";

const faces = [media.advisor.src, media.paperwork.src, media.thinker.src, media.support.src];
const focus = ["23% 12%", "62% 34%", "42% 18%", "46% 30%"];

/** A large, detailed picture of a working screen. Sample data, decorative. */
const Screen = ({ app, nav, on, title, spec }: { app: string; nav: string[]; on: number; title: string; spec: ScreenSpec }) => (
  <div className="scr" aria-hidden="true">
    <div className="scr__bar"><i /><i /><i /><span>{app}</span></div>
    <div className="scr__body">
      <ul className="scr__nav">{nav.map((n, i) => <li key={n} className={i === on ? "is-on" : undefined}>{n}</li>)}</ul>
      <div className="scr__main">
        <div className="scr__head">
          <strong>{title}</strong>
          <span>{faces.slice(0, 3).map((f, i) => <img key={f} src={f} alt="" style={{ objectPosition: focus[i] }} />)}</span>
        </div>
        <dl className="scr__stats">{spec.stats.map(([a, b, c]) => <div key={a}><dt>{a}</dt><dd>{b}{c && <em className={c[0] === "!" ? "is-hot" : undefined}>{c.replace(/^!/, "")}</em>}</dd></div>)}</dl>
        <div className="scr__grid"><Visual v={spec.main} /><Visual v={spec.side} /></div>
      </div>
    </div>
    {spec.toast && <p className="scr__toast"><img src={faces[on % 4]} alt="" style={{ objectPosition: focus[on % 4] }} /><span>{spec.toast}</span></p>}
  </div>
);

export default Screen;
