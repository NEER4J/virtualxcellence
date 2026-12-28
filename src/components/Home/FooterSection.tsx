import Link from "@/i18n/Link";
import { company, officesFor } from "@/content/company";
import { content, getLocale } from "@/i18n/server";
import { fill } from "@/i18n/text";
import { VersionLinks } from "@/components/site/Versions";
import { Button } from "@/components/site/ui";
import { contactHref } from "@/content/topics";

interface FooterProps {
  ctaHeading?: string;
  ctaText?: string;
  buttonLabel?: string;
  buttonLink?: string;
  /** Set to false on pages that end with their own enquiry form. */
  cta?: boolean;
}

const FooterSection = ({ ctaHeading, ctaText, buttonLabel, buttonLink = contactHref("project"), cta = true }: FooterProps) => {
  const c = content(), t = c.ui.footer;
  return (
  <footer className="vx vx-footer">
    {cta && <div className="vx-footer__cta" style={{ backgroundImage: "url(/assets/imgs/site/sized/window-1080.webp)" }}>
      <div>
        <h2>{ctaHeading || t.heading}</h2>
        <p>{ctaText || c.ui.enquire}</p>
        <Button href={buttonLink}>{buttonLabel || c.ui.discuss}</Button>
      </div>
    </div>}

    <div className="container">
      <div className="vx-footer__cols">
        <div className="vx-footer__about">
          <img src="/assets/imgs/logo/VX-Logo.png" alt="Virtual Xcellence" width={148} height={36} />
          <p>{c.company.summary}</p>
          <ul className="vx-footer__social">
            <li><a href={company.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={company.social.x} target="_blank" rel="noopener noreferrer">X</a></li>
            <li><a href={company.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
        <nav aria-label={t.solutions}>
          <h3>{t.solutions}</h3>
          <ul>
            {c.solutions.map((s) => (
              <li key={s.slug}><Link href={`/solutions/${s.slug}`}>{s.title}</Link></li>
            ))}
            <li><Link href="/industries">{t.industries}</Link></li>
          </ul>
        </nav>
        <nav aria-label={t.company}>
          <h3>{t.company}</h3>
          <ul>
            <li><Link href="/about">{t.links.about}</Link></li>
            <li><Link href="/about/leadership">{t.links.leadership}</Link></li>
            <li><Link href="/about/credentials">{t.links.credentials}</Link></li>
            <li><Link href="/work">{t.links.work}</Link></li>
            <li><Link href="/lab">{t.links.lab}</Link></li>
            <li><Link href="/insights">{t.links.insights}</Link></li>
            {getLocale() === "ar" && <li><Link href="/saudi-arabia-gcc">{c.pages.sitemap.names.region}</Link></li>}
            <li><Link href="/careers">{t.links.careers}</Link></li>
          </ul>
        </nav>
        <div>
          <h3>{t.contact}</h3>
          <ul>
            {officesFor(getLocale()).map((l) => l.phone && <li key={l.id}>{c.offices[l.id].country} <a href={l.phone.href} dir="ltr">{l.phone.label}</a></li>)}
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><Link href="/about/locations">{t.links.locations}</Link></li>
          </ul>
        </div>
      </div>

      <nav className="vx-footer__langs" aria-label={c.ui.version.label}>
        <h3>{c.ui.version.heading}</h3>
        <VersionLinks notes />
      </nav>

      <div className="vx-footer__legal">
        <p>{fill(t.rights, { year: new Date().getFullYear(), company: company.name })}</p>
        <ul>
          <li><Link href="/terms-conditions">{t.legal.terms}</Link></li>
          <li><Link href="/terms-of-sale">{t.legal.sale}</Link></li>
          <li><Link href="/refund-policy">{t.legal.refund}</Link></li>
          <li><Link href="/privacy-policy">{t.legal.privacy}</Link></li>
          <li><Link href="/sitemap">{t.legal.sitemap}</Link></li>
        </ul>
      </div>
    </div>
  </footer>
  );
};

export default FooterSection;
