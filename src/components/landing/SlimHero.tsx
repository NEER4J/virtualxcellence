import type { ReactNode } from "react";
import { Trail, type Crumb } from "@/components/site/ui";
import type { Backdrop as Spec } from "@/content/landing/types";
import Backdrop from "./Backdrop";

/** Short photo header for articles, job posts, legal pages and the sitemap. */
const SlimHero = ({ title, lead, meta, trail, back, children }: { title: string; lead?: string; meta?: string; trail?: Crumb[]; back: Spec; children?: ReactNode }) => (
  <section className="vx ld-hero ld-hero--slim">
    <Backdrop back={back} eager />
    <div className="ld-hero__text"><Trail items={trail} /></div>
    <div className="ld-hero__text"><h1>{title}</h1>{lead && <p>{lead}</p>}{meta && <p className="meta">{meta}</p>}{children}</div>
  </section>
);

export default SlimHero;
