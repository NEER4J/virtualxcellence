import Link from "next/link";
import { LogoGrid } from "@/components/site/ui";
import { company } from "@/content/company";
import { solutions } from "@/content/solutions";
import { engagements } from "@/content/work";
import { contactHref } from "@/content/topics";
import Mark from "./Mark";

const HomeBrand = () => (
  <main className="vx home h2">
    <section className="h2-hero">
      <Mark className="h2-mark" />
      <div className="wrap">
        <h1>From technology ambition to measurable business impact</h1>
        <p>We modernize critical systems, deploy enterprise AI and stay accountable for the result.</p>
        <div className="vx-actions">
          <Link className="vx-btn vx-btn--dark" href={contactHref("project")}>Discuss your project</Link>
          <Link className="vx-btn vx-btn--plain" href="/work">Explore our work</Link>
        </div>
      </div>
    </section>

    <section className="h2-sol" aria-label="What we do">
      {solutions.map((s) => (
        <Link key={s.slug} href={`/solutions/${s.slug}`}>
          <h2>{s.title}</h2>
          <p>{s.summary}</p>
          <span>Start with {s.firstStep.title.charAt(0).toLowerCase() + s.firstStep.title.slice(1)}</span>
        </Link>
      ))}
    </section>

    <section className="wrap h2-about">
      <p>
        Founded in {company.foundedYear} and headquartered in Mississauga, we work with one accountable lead, a baseline
        recorded before we begin, and code that belongs to you.
      </p>
      <Link className="vx-link" href="/about">About Virtual Xcellence</Link>
    </section>

    <section className="wrap h2-work">
      <h2>Selected work</h2>
      <ul>
        {engagements.map((e) => (
          <li key={e.slug}>
            <strong>{e.reported?.value || e.sector}</strong>
            <div>
              <h3>{e.title}</h3>
              <p>{e.summary}</p>
            </div>
            <p>{e.reported ? `${e.sector}: ${e.reported.label}` : "Ask us about scope and results"}</p>
          </li>
        ))}
      </ul>
      <Link className="vx-link" href="/work">See all our work</Link>
    </section>

    <section className="h2-lab">
      <div className="wrap">
        <h2>Try our AI before you talk to us</h2>
        <div>
          <p>Search a policy library as different employees, set limits for an invoice agent, or test the numbers for your own process.</p>
          <Link className="vx-btn vx-btn--inverse" href="/lab">Open the Innovation Lab</Link>
        </div>
      </div>
    </section>

    <section className="wrap h2-logos">
      <h2>Organizations we&apos;ve worked with</h2>
      <LogoGrid />
    </section>

    <section className="h2-gcc">
      <div className="wrap">
        <h2>Working in Saudi Arabia and the Gulf</h2>
        <div>
          <p>Data location, NCA and PDPL requirements, Arabic and local support are settled at the start.</p>
          <Link className="vx-link" href="/saudi-arabia-gcc">Saudi Arabia & GCC</Link>
        </div>
      </div>
    </section>
  </main>
);

export default HomeBrand;
