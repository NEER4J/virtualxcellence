import Link from "next/link";
import { LogoGrid } from "@/components/site/ui";
import { company } from "@/content/company";
import { engagements } from "@/content/work";
import { contactHref } from "@/content/topics";
import ProblemPicker from "./ProblemPicker";

const [retail, logistics, finance] = engagements;

const HomeTiles = () => (
  <main className="vx home h3">
    <div className="wrap">
      <section className="h3-hero">
        <h1>From technology ambition to measurable business impact</h1>
        <div>
          <p>Software, enterprise AI and security, with one accountable lead from first meeting to handover.</p>
          <div className="vx-actions">
            <Link className="vx-btn vx-btn--primary" href={contactHref("project")}>Discuss your project</Link>
            <Link className="vx-btn vx-btn--soft" href="/work">Explore our work</Link>
          </div>
        </div>
      </section>

      <ProblemPicker />

      <section className="h3-grid" aria-label="Selected work and company facts">
        <Link href="/work" className="t red tall">
          <span>{retail.sector}</span>
          <strong>{retail.reported?.value}</strong>
          <p>{retail.reported?.label} from {retail.title.replace(/^AI/, "AI")}</p>
        </Link>
        <Link href="/work" className="t grey">
          <span>{logistics.sector}</span>
          <strong>{logistics.reported?.value}</strong>
          <p>{logistics.reported?.label} with conversational AI</p>
        </Link>
        <Link href="/lab" className="t navy">
          <h2>Try our AI demos</h2>
          <p>Knowledge search, an invoice agent and a before-and-after calculator. No sign-up.</p>
        </Link>
        <Link href="/work" className="t line">
          <span>{finance.sector}</span>
          <h2>{finance.title}</h2>
          <p>{finance.summary}</p>
        </Link>
        <Link href="/about" className="t grey">
          <span>Established</span>
          <strong>{company.foundedYear}</strong>
          <p>Headquartered in Mississauga, with delivery in Delhi NCR</p>
        </Link>
      </section>

      <section className="h3-logos">
        <h2>Organizations we&apos;ve worked with</h2>
        <LogoGrid />
      </section>

      <section className="h3-steps">
        <h2>Start small, then decide</h2>
        <ol>
          <li><h3>Meet the lead</h3><p>Talk to the person who would run the work.</p></li>
          <li><h3>Run one pilot</h3><p>Fixed scope, with a baseline recorded first.</p></li>
          <li><h3>Expand if it works</h3><p>Only if it met the target you set.</p></li>
        </ol>
      </section>

      <section className="h3-gcc">
        <h2>Working in Saudi Arabia and the Gulf</h2>
        <div>
          <p>Data location, NCA and PDPL requirements, Arabic and local support are settled at the start.</p>
          <Link className="vx-btn vx-btn--soft" href="/saudi-arabia-gcc">Saudi Arabia & GCC</Link>
        </div>
      </section>
    </div>
  </main>
);

export default HomeTiles;
