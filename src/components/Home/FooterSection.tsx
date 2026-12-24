import Link from "next/link";
import { company } from "@/content/company";
import { solutions } from "@/content/solutions";
import { media } from "@/content/media";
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

const FooterSection: React.FC<FooterProps> = ({
  ctaHeading = "Start with a conversation, or a small pilot",
  ctaText = "Tell us what you're trying to fix. We'll say whether we can help, who would lead it and what a sensible first step looks like.",
  buttonLabel = "Discuss your project",
  buttonLink = contactHref("project"),
  cta = true,
}) => (
  <footer className="vx vx-footer">
    {cta && <div className="vx-footer__cta" style={{ backgroundImage: `url(${media.window.src})` }}>
      <div>
        <h2>{ctaHeading}</h2>
        <p>{ctaText}</p>
        <Button href={buttonLink}>{buttonLabel}</Button>
      </div>
    </div>}

    <div className="container">
      <div className="vx-footer__cols">
        <div className="vx-footer__about">
          <img src="/assets/imgs/logo/VX-Logo.png" alt="Virtual Xcellence" width={148} height={36} />
          <p>{company.summary}</p>
          <ul className="vx-footer__social">
            <li><a href={company.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={company.social.x} target="_blank" rel="noopener noreferrer">X</a></li>
            <li><a href={company.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
        <nav aria-label="Solutions">
          <h3>Solutions</h3>
          <ul>
            {solutions.map((s) => (
              <li key={s.slug}><Link href={`/solutions/${s.slug}`}>{s.title}</Link></li>
            ))}
            <li><Link href="/industries">Industries</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h3>Company</h3>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/about/leadership">Leadership</Link></li>
            <li><Link href="/about/credentials">Credentials</Link></li>
            <li><Link href="/work">Our work</Link></li>
            <li><Link href="/lab">Innovation Lab</Link></li>
            <li><Link href="/insights">Insights</Link></li>
            <li><Link href="/saudi-arabia-gcc">Saudi Arabia & GCC</Link></li>
            <li><Link href="/careers">Careers</Link></li>
          </ul>
        </nav>
        <div>
          <h3>Contact</h3>
          <ul>
            <li>Canada <a href={company.phones.canada.href}>{company.phones.canada.label}</a></li>
            <li>India <a href={company.phones.india.href}>{company.phones.india.label}</a></li>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><Link href="/about/locations">Office addresses</Link></li>
          </ul>
        </div>
      </div>

      <div className="vx-footer__legal">
        <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        <ul>
          <li><Link href="/terms-conditions">Terms & Conditions</Link></li>
          <li><Link href="/terms-of-sale">Terms of Sale</Link></li>
          <li><Link href="/refund-policy">Refund Policy</Link></li>
          <li><Link href="/privacy-policy">Privacy Policy</Link></li>
          <li><Link href="/sitemap">Sitemap</Link></li>
        </ul>
      </div>
    </div>
  </footer>
);

export default FooterSection;
