import type { ReactNode } from "react";
import FooterSection from "@/components/Home/FooterSection";
import PageSchema from "@/components/SEO/PageSchema";
import { formatDate } from "@/lib/dates";
import Toc from "./Toc";
import SlimHero from "@/components/landing/SlimHero";
import { media } from "@/content/media";

/** Layout for policies and terms: contents on the left, text on the right. */
const LegalPage = ({ path, title, lead, contents, question, updated, children }: { path: string; title: string; lead: string; contents: { id: string; label: string }[]; question: string; /** ISO date of the last change to the text. */ updated: string; children: ReactNode }) => (
  <div className="body-wrapper">
    <main>
      <SlimHero back={{ src: media.columns.src, focus: "50% 60%" }} title={title} lead={lead} meta={`Last updated ${formatDate(updated)}`} />
      <div className="vx">
        <div className="container vx-article">
          <Toc items={contents} />
          <article className="vx-prose vx-prose--legal">
            {children}
          </article>
        </div>
      </div>
    </main>
    <PageSchema path={path} />
    <FooterSection ctaHeading={question} ctaText="Write to us and we'll answer by email." buttonLabel="Contact us" buttonLink="/contact" />
  </div>
);

export default LegalPage;
