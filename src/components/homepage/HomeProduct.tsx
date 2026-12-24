import Link from "next/link";
import { LogoGrid } from "@/components/site/ui";
import { solutions } from "@/content/solutions";
import { engagements } from "@/content/work";
import { contactHref } from "@/content/topics";
import ApprovalPanel from "./ApprovalPanel";

const HomeProduct = () => (
  <main className="vx home h1">
    <section className="h1-hero">
      <div className="wrap">
        <div className="h1-hero__text">
          <h1>From technology ambition to measurable business impact</h1>
          <div>
            <p>We modernize critical systems and build enterprise AI that knows when to ask a person.</p>
            <div className="vx-actions">
              <Link className="vx-btn vx-btn--primary" href={contactHref("project")}>Discuss your project</Link>
              <Link className="vx-btn vx-btn--secondary" href="/work">Explore our work</Link>
            </div>
          </div>
        </div>
        <ApprovalPanel />
        <p className="h1-cap">A working sample with made-up invoices. The agent posts routine ones and stops at the rules you set. Try approving one.</p>
      </div>
    </section>

    <section className="wrap h1-logos">
      <h2>Organizations we&apos;ve worked with</h2>
      <LogoGrid />
    </section>

    <section className="wrap h1-sol">
      <h2>What we do</h2>
      <ul>
        {solutions.map((s) => (
          <li key={s.slug}>
            <h3><Link href={`/solutions/${s.slug}`}>{s.title}</Link></h3>
            <p>{s.summary}</p>
            <ul>{s.services.map((x) => <li key={x.href}><Link href={x.href}>{x.title}</Link></li>)}</ul>
          </li>
        ))}
      </ul>
    </section>

    <section className="h1-work">
      <div className="wrap">
        <header><h2>Selected work</h2><Link className="vx-link" href="/work">See all our work</Link></header>
        <ul>
          {engagements.map((e) => (
            <li key={e.slug}>
              <span>{e.sector}</span>
              <h3>{e.title}</h3>
              <p>{e.summary}</p>
              {e.reported && <p className="fig"><strong>{e.reported.value}</strong> {e.reported.label}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="wrap h1-start">
      <h2>Start small, then decide</h2>
      <ol>
        <li><h3>Meet the lead</h3><p>You talk to the person who would run the work, and we say whether we&apos;re the right fit.</p></li>
        <li><h3>Run one pilot</h3><p>One process, a fixed scope and a baseline recorded before we begin. You keep the code.</p></li>
        <li><h3>Expand if it works</h3><p>We continue only if the pilot met the target you set.</p></li>
      </ol>
    </section>

    <section className="wrap h1-gcc">
      <h2>Working in Saudi Arabia and the Gulf</h2>
      <div>
        <p>Data location, NCA and PDPL requirements, Arabic and local support are settled at the start.</p>
        <p><Link className="vx-link" href="/saudi-arabia-gcc">Saudi Arabia & GCC</Link></p>
      </div>
    </section>
  </main>
);

export default HomeProduct;
