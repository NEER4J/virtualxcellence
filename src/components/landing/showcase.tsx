import type { ReactNode } from "react";
import type { Backdrop as BackSpec, FeatureSpec, ScreenFeature, Visual as VisualSpec } from "@/content/landing/types";
import { appScreens } from "@/content/landing/screens";
import type { Mock } from "@/components/mock/types";
import { CompareSlider, FlipCards, Untangle } from "./Compare";
import Explorer from "./Explorer";
import Rail from "./Rail";
import Score from "./Score";
import Scrolly from "./Scrolly";
import StepStrips from "./StepStrips";
import Visual from "./Visual";
import { Band, Shift } from "./sections";
import type { ScoreSpec } from "@/content/landing/types";
import Photo from "@/components/site/Photo";

export type ShowLayout = "scrolly" | "explorer" | "mosaic" | "mirror" | "rail";

const Note = () => <p className="ld-sample">Pictures of screens are illustrations with sample data.</p>;

/** Uneven tiles that mix photos, dark and light surfaces. `mirror` swaps the sides. */
const Mosaic = ({ items, photos, mirror }: { items: FeatureSpec[]; photos: BackSpec[]; mirror?: boolean }) => (
  <ul className={`mz is-${items.length}${mirror ? " is-mirror" : ""}`}>
    {items.map((f, i) => {
      const photo = i === 0 ? photos[0] : i === items.length - 1 ? photos[1 % photos.length] : undefined;
      return (
        <li key={f.title} className={`rise${photo ? " has-photo" : ""}`}>
          {photo && <Photo src={photo.src} focus={photo.focus} sizes="(max-width: 991px) 100vw, 60vw" />}
          <div className="mz__text">
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            {f.items && f.items.length > 0 && <ul>{f.items.map((x) => <li key={x}>{x}</li>)}</ul>}
          </div>
          <Visual v={f.visual} />
        </li>
      );
    })}
  </ul>
);

/** The main feature section of a landing page, in one of five layouts. */
export const Showcase = ({ id, title, intro, items, layout, photos }: { id: string; title: string; intro?: string; items: FeatureSpec[]; layout: ShowLayout; photos: BackSpec[] }) => {
  if (layout === "rail") return <><Rail title={title} intro={intro} items={items} photos={photos.map((p) => p.src)} /><div className="vx"><div className="container"><Note /></div></div></>;
  const set = appScreens[id];
  const screens: ScreenFeature[] = set ? items.map((f, i) => ({ title: f.title, text: f.text, items: f.items, main: f.visual as Mock, win: set.items[i] })) : [];
  return (
    <Band title={title} intro={intro}>
      {layout === "scrolly" && set ? <Scrolly app={set.app} items={screens} photos={photos.map((p) => p.src)} /> : layout === "explorer" && set ? <Explorer app={set.app} items={screens} back={photos[0]} /> : <Mosaic items={items} photos={photos} mirror={layout === "mirror"} />}
      <Note />
    </Band>
  );
};

/** Today against with us: a drag handle, turning cards or plain rows. */
export const ShiftShow = ({ title, rows, look, app, photos }: { title: string; rows: string[][]; look: "slider" | "flip" | "rows"; app: string; photos: BackSpec[] }) =>
  look === "rows" ? <Shift title={title} rows={rows} /> : <Band title={title} intro={look === "slider" ? "Drag the handle to see the difference." : undefined}>{look === "slider" ? <CompareSlider rows={rows} app={app} /> : <FlipCards rows={rows} photos={photos} />}</Band>;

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

/** The documents a client keeps, spread out like papers on a table. */
export const Pack = ({ items, docs }: { items: string[]; docs: VisualSpec[] }) => (
  <Band tone="soft" title="What you receive" intro="Four things that are yours to keep, whoever you work with next.">
    <ul className="pck">{items.map((t, i) => <li key={t} className="rise"><div><Visual v={docs[i]} /></div><h3>{t}</h3></li>)}</ul>
  </Band>
);

export const Board = ({ items }: { items: ScoreSpec[] }) => <section className="vx brd-wrap"><Score items={items} /></section>;

export const Problems = ({ title, problems, goals, back }: { title: string; problems: string[]; goals: string[]; back: BackSpec }) => (
  <Band title={title} intro="The problems people bring us, and what they want in their place."><Untangle problems={problems} goals={goals} back={back} /></Band>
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
