import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import ContactFormFromUrl from "@/components/site/ContactFormFromUrl";
import LocationList from "@/components/site/LocationList";
import Backdrop from "@/components/landing/Backdrop";
import { Band, LogoStrip } from "@/components/landing/sections";
import { Trail } from "@/components/site/ui";
import { company, officesFor } from "@/content/company";
import { media } from "@/content/media";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/contact"); };

export default async function ContactPage({ params }: Props) {
  const { c, locale } = await openPage(params);
  const t = c.pages.contact, projects = Object.fromEntries(c.engagements.map((e) => [e.slug, e.title]));
  return (
    <div className="body-wrapper">
      <main>
        <section className="vx ld-contact">
          <div className="side">
            <Backdrop back={{ src: media.support.src, focus: "43% 40%" }} eager />
            <Trail items={[{ label: t.crumb, href: "/contact" }]} />
            <div>
              <h1>{t.title}</h1>
              <p>{t.lead}</p>
              <ol className="next" aria-label={t.next.label}>{t.next.steps.map((x, i) => <li key={x}><i>{i + 1}</i>{x}</li>)}</ol>
            </div>
          </div>
          <div className="form">
            <h2>{t.form}</h2>
            <ContactFormFromUrl projects={projects} />
          </div>
        </section>
        <Band title={t.direct}>
          <ul className="ld-direct">
            {officesFor(locale).map((l) => l.phone && <li key={l.id}><a href={l.phone.href}><span>{c.offices[l.id].country}</span><b dir="ltr">{l.phone.label}</b></a></li>)}
            <li><a href={`mailto:${company.email}`}><span>{t.newProjects}</span><b>{company.email}</b></a></li>
            <li><a href={`mailto:${company.supportEmail}`}><span>{t.clients}</span><b>{company.supportEmail}</b></a></li>
          </ul>
        </Band>
        <LogoStrip />
        <Band title={t.offices}><LocationList /></Band>
      </main>
      <PageSchema path="/contact" type="ContactPage" />
      <FooterSection ctaHeading={t.footer.heading} ctaText={t.footer.text} buttonLabel={t.footer.button} buttonLink="/about/credentials" />
    </div>
  );
}
