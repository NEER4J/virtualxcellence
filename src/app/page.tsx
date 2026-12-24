import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import AskDemo from "@/components/landing/AskDemo";
import Clip from "@/components/landing/Clip";
import SolutionPanels from "@/components/landing/SolutionPanels";
import { SparkIcon } from "@/components/site/Icons";
import WorkCards from "@/components/site/WorkCards";
import { Button } from "@/components/site/ui";
import { clients, company } from "@/content/company";
import { media } from "@/content/media";
import { engagements } from "@/content/work";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/", "Enterprise Technology & Transformation", "We help organizations modernize critical systems, deploy enterprise AI and improve operations, with clear accountability for delivery. Headquartered in Canada.", [
    "enterprise AI", "AI automation", "software development", "cloud migration", "cybersecurity", "fractional CTO", "technology consulting Canada", "digital transformation Saudi Arabia",
  ]);

const skills = ["AI agents", "Cloud", "Integration", "Mobile apps", "Cybersecurity", "Forecasting"];
const [retail, logistics] = engagements;

const Home = () => (
  <div className="body-wrapper">
    <main className="vx lp">
      <section className="lp-hero" style={{ backgroundImage: `url(${media.sky.src})` }}>
        <img className="lp-hero__person" src={media.heroPerson.src} alt="" fetchPriority="high" />
        <div className="lp-hero__text">
          <h1>From technology ambition to measurable business impact</h1>
          <p>We modernize critical systems and put AI to work, with one person accountable for the result.</p>
          <div className="vx-actions">
            <Button href={contactHref("project")}>Discuss your project</Button>
            <Button href="/work" variant="glass">Explore our work</Button>
          </div>
        </div>
        <ul className="lp-cards">
          <li className="glass">
            <Link href="/solutions">
              <span className="tags">{skills.map((s) => <i key={s}>{s}</i>)}</span>
              <b>What we do</b>
            </Link>
          </li>
          <li className="photo">
            <Link href="/solutions/cybersecurity-resilience">
              <img src={media.server.src} alt="" />
              <b>Systems you can trust</b>
            </Link>
          </li>
          <li className="dark">
            <Link href="/lab">
              <span className="say">AI <SparkIcon /> that stops and asks a person <em>when it should</em></span>
              <b>Try the demo</b>
            </Link>
          </li>
          <li className="white">
            <Link href="/lab#invoice-agent">
              <span className="rows">
                <span><i>Supplies</i><i>$640</i><i className="ok">Posted</i></span>
                <span><i>Freight</i><i>$4,200</i><i className="ok">Posted</i></span>
                <span><i>New bank</i><i>$2,750</i><i className="ask">Ask me</i></span>
              </span>
              <b>Invoice agent, sample data</b>
            </Link>
          </li>
          <li className="stat">
            <Link href="/work">
              <strong>{logistics.reported?.value}</strong>
              <b>{logistics.reported?.label} for a {logistics.client.toLowerCase()}</b>
            </Link>
          </li>
        </ul>
      </section>

      <section className="lp-wrap lp-say">
        <h2>
          We help teams get old systems <img src={media.tower.src} alt="" /> modernized, put AI <span className="chip"><SparkIcon /></span> to work,{" "}
          <em>and know exactly who</em> <img src={media.lead.src} alt="" /> <em>is accountable for the result.</em>
        </h2>
        <Button href="/about" variant="soft">About Virtual Xcellence</Button>
      </section>

      <section className="lp-wrap lp-bento" aria-label="Company at a glance">
        <div className="tile grey">
          <span>Founded</span>
          <strong>{company.foundedYear}</strong>
          <p>Headquartered in Mississauga, Canada, with a delivery centre in Delhi NCR.</p>
        </div>
        <div className="tile video">
          <Clip src={media.teamVideo.src} poster={media.teamVideo.poster} label="Two colleagues reviewing work on a tablet" />
          <p>One lead, from the first meeting to handover</p>
        </div>
        <div className="tile black">
          <span>{retail.sector}</span>
          <strong>{retail.reported?.value}</strong>
          <p>{retail.reported?.label} from {retail.title}</p>
        </div>
      </section>

      <section className="lp-logos">
        <h2>Organizations we&apos;ve worked with</h2>
        <div className="lp-marquee">
          {[0, 1].map((n) => (
            <ul key={n} aria-hidden={n === 1}>
              {clients.map((c) => <li key={c.name}><img src={c.logo} alt={n ? "" : c.name} width={180} height={138} /></li>)}
            </ul>
          ))}
        </div>
      </section>

      <section className="lp-wrap lp-block">
        <header className="lp-head">
          <h2>Four ways we help</h2>
          <p>Each one starts with a small, clear first step, so you can judge the work before you commit.</p>
        </header>
        <SolutionPanels />
      </section>

      <section className="lp-frame lp-demo" style={{ backgroundImage: `url(${media.skyAlt.src})` }}>
        <h2>Ask a question, see the source</h2>
        <p>This knowledge search answers from company policies and respects who is asking. Change the role and watch the answer change.</p>
        <AskDemo />
        <p className="note">Runs live on a fictional policy library. It shows the search step, without a language model. <Link href="/lab">More demos in the Innovation Lab</Link></p>
      </section>

      <section className="lp-wrap lp-block">
        <header className="lp-head">
          <h2>Selected work</h2>
          <Button href="/work" variant="soft">See all our work</Button>
        </header>
        <WorkCards overview />
      </section>

      <section className="lp-wrap lp-start">
        <div className="tile video">
          <Clip src={media.leadVideo.src} poster={media.leadVideo.poster} label="A specialist at his desk, smiling at the camera" />
          <p>You meet the person who would lead your work first</p>
        </div>
        <div>
          <h2>Start small, then decide</h2>
          <ol>
            <li><h3>Meet the lead</h3><p>You explain the problem. We say whether we&apos;re the right fit.</p></li>
            <li><h3>Run one pilot</h3><p>One process, a fixed scope and a baseline recorded first. You keep the code.</p></li>
            <li><h3>Expand if it works</h3><p>We continue only if the pilot met the target you set.</p></li>
          </ol>
          <Button href={contactHref("pilot")}>Plan a pilot</Button>
        </div>
      </section>

      <section className="lp-frame lp-gcc" style={{ backgroundImage: `url(${media.riyadh.src})` }}>
        <div>
          <h2>Working in Saudi Arabia and the Gulf</h2>
          <p>We settle the local questions with you before work starts.</p>
          <ul><li>Data location</li><li>NCA and PDPL</li><li>Arabic</li><li>Local support</li></ul>
          <div className="vx-actions">
            <Button href="/saudi-arabia-gcc" variant="inverse">Saudi Arabia & GCC</Button>
            <Link href="/ar/saudi-arabia-gcc" lang="ar" className="vx-btn vx-btn--glass">اقرأ بالعربية</Link>
          </div>
        </div>
      </section>
    </main>
    <FooterSection />
  </div>
);

export default Home;
