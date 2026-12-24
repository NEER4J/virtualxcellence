import type { SceneName } from "@/content/scenes";
import type { ReactNode } from "react";
import ShotTile from "@/components/mock/ShotTile";
import type { Shot } from "@/components/mock/shot-types";
import Photo from "@/components/site/Photo";
import type { Backdrop as BackSpec, FeatureSpec, ScoreSpec } from "@/content/landing/types";
import { CompareSlider, FlipCards, Untangle } from "./Compare";
import Explorer from "./Explorer";
import Rail from "./Rail";
import Score from "./Score";
import Scrolly from "./Scrolly";
import StepStrips from "./StepStrips";
import { Band, Shift } from "./sections";

export type ShowLayout = "scrolly" | "explorer" | "mosaic" | "mirror" | "rail";

const Note = () => <p className="ld-sample">Pictures of screens are illustrations with sample data.</p>;

/** Tiles of different widths, each a small mockup with its text underneath. `mirror` swaps the wide and narrow ones. */
const Mosaic = ({ items, mirror }: { items: FeatureSpec[]; mirror?: boolean }) => (
  <ul className={`mz is-${items.length}${mirror ? " is-mirror" : ""}`}>
    {items.map((f) => (
      <li key={f.title} className="rise">
        <ShotTile v={f.visual} />
        <h3>{f.title}</h3>
        <p>{f.text}</p>
        {f.items && f.items.length > 0 && <ul>{f.items.map((x) => <li key={x}>{x}</li>)}</ul>}
      </li>
    ))}
  </ul>
);

/** The main feature section of a landing page, in one of five layouts. */
export const Showcase = ({ title, intro, items, layout }: { title: string; intro?: string; items: FeatureSpec[]; layout: ShowLayout }) => {
  if (layout === "rail") return <><Rail title={title} intro={intro} items={items} /><div className="vx"><div className="container"><Note /></div></div></>;
  return (
    <Band title={title} intro={intro}>
      {layout === "scrolly" ? <Scrolly items={items} /> : layout === "explorer" ? <Explorer items={items} /> : <Mosaic items={items} mirror={layout === "mirror"} />}
      <Note />
    </Band>
  );
};

/** Today against with us: a drag handle, turning cards or plain rows. */
export const ShiftShow = ({ title, rows, look, calm = "haze", photos }: { title: string; rows: string[][]; look: "slider" | "flip" | "rows"; calm?: SceneName; photos: BackSpec[] }) =>
  look === "rows" ? <Shift title={title} rows={rows} /> : <Band title={title} intro={look === "slider" ? "Drag the handle to see the difference." : undefined}>{look === "slider" ? <CompareSlider rows={rows} bg={calm} /> : <FlipCards rows={rows} photos={photos} />}</Band>;

/** Steps as expanding photos. */
export const StripSteps = ({ title, intro, items, photos, plain }: { title: string; intro?: string; items: { title: string; text: string }[]; photos: BackSpec[]; plain?: boolean }) => (
  <Band title={title} intro={intro}><StepStrips items={items} photos={photos} plain={plain} /></Band>
);

/** Steps along a line that fills as you scroll. */
export const TrackSteps = ({ title, intro, items }: { title: string; intro?: string; items: { title: string; text: string }[] }) => (
  <Band tone="ink" title={title} intro={intro}>
    <ol className="trk">{items.map((s, i) => <li key={s.title} className="rise"><i>{i + 1}</i><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
  </Band>
);

/** The four things a client keeps. */
export const Pack = ({ items, docs }: { items: string[]; docs: Shot[] }) => (
  <Band title="What you receive" intro="Four things that are yours to keep, whoever you work with next.">
    <ul className="pck">{items.map((t, i) => <li key={t} className="rise"><ShotTile v={docs[i]} /><h3>{t}</h3></li>)}</ul>
  </Band>
);

export const Board = ({ items }: { items: ScoreSpec[] }) => <section className="vx brd-wrap"><Score items={items} /></section>;

export const Problems = ({ title, problems, goals }: { title: string; problems: string[]; goals: string[] }) => (
  <Band title={title} intro="The problems people bring us, and what they want in their place."><Untangle problems={problems} goals={goals} /></Band>
);

/** Text beside three overlapping photos that drift at different speeds. */
export const Collage = ({ photos, note, children, flip }: { photos: BackSpec[]; note?: string; children: ReactNode; flip?: boolean }) => (
  <Band>
    <div className={`col${flip ? " is-flipped" : ""}`}>
      <div className="col__text rise">{children}</div>
      <div className="col__pics">
        {photos.slice(0, 3).map((p) => <Photo key={p.src} src={p.src} focus={p.focus} sizes="(max-width: 991px) 60vw, 35vw" />)}
        {note && <p>{note}</p>}
      </div>
    </div>
  </Band>
);
