import { Fragment } from "react";
import FooterSection from "@/components/Home/FooterSection";
import PageSchema from "@/components/SEO/PageSchema";
import type { LegalBlock, LegalText } from "@/content/en/pages/legal";
import { versions } from "@/i18n/config";
import { content, getLocale } from "@/i18n/server";
import { fill, formatDate } from "@/i18n/text";
import Toc from "./Toc";
import SlimHero from "@/components/landing/SlimHero";
import { media } from "@/content/media";

const Bold = ({ text }: { text: string }) => <>{text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>;

const Block = ({ block }: { block: LegalBlock }) => {
  if (typeof block === "string") return <p><Bold text={block} /></p>;
  if ("subtitle" in block) return <h3>{block.subtitle}</h3>;
  if ("list" in block) return <ul>{block.list.map((x) => <li key={x}>{x}</li>)}</ul>;
  if ("steps" in block) return <ol>{block.steps.map((x) => <li key={x}>{x}</li>)}</ol>;
  // Keeps the plus sign of a phone number in front when the page reads right to left.
  return <p><strong>{block.label}:</strong> {versions[getLocale()].dir === "rtl" ? <bdi>{block.value}</bdi> : block.value}</p>;
};

/** Layout for policies and terms: contents on the left, text on the right. */
const LegalPage = ({ path, text }: { path: string; text: LegalText }) => {
  const t = content().pages.legal;
  return (
    <div className="body-wrapper">
      <main>
        <SlimHero back={{ src: media.columns.src, focus: "50% 60%" }} title={text.title} lead={text.lead} meta={fill(t.updated, { date: formatDate(getLocale(), text.updated) })} />
        <div className="vx">
          <div className="container vx-article">
            <Toc items={text.sections.map((s) => ({ id: s.id, label: s.title.replace(/^\d+\.\s*/, "") }))} />
            <article className="vx-prose vx-prose--legal">
              {text.sections.map((s) => (
                <Fragment key={s.id}>
                  <h2 id={s.id}>{s.title}</h2>
                  {s.text.map((block, i) => <Block key={i} block={block} />)}
                </Fragment>
              ))}
            </article>
          </div>
        </div>
      </main>
      <PageSchema path={path} />
      <FooterSection ctaHeading={text.question} ctaText={t.contact.text} buttonLabel={t.contact.button} buttonLink="/contact" />
    </div>
  );
};

export default LegalPage;
