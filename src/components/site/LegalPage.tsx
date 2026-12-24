import type { ReactNode } from "react";
import FooterSection from "@/components/Home/FooterSection";
import { formatDate } from "@/content/insights";
import Toc from "./Toc";
import { PageHero } from "./ui";

/** Layout for policies and terms: contents on the left, text on the right. */
const LegalPage = ({ title, lead, contents, question, updated, children }: { title: string; lead: string; contents: { id: string; label: string }[]; question: string; /** ISO date of the last change to the text. */ updated: string; children: ReactNode }) => (
  <div className="body-wrapper">
    <main>
      <PageHero title={title} lead={lead} />
      <div className="vx">
        <div className="container vx-article">
          <Toc items={contents} />
          <article className="vx-prose vx-prose--legal">
            <p className="meta">Last updated {formatDate(updated)}</p>
            {children}
          </article>
        </div>
      </div>
    </main>
    <FooterSection ctaHeading={question} ctaText="Write to us and we'll answer by email." buttonLabel="Contact us" buttonLink="/contact" />
  </div>
);

export default LegalPage;
