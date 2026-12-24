import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import DemoTiles from "@/components/site/lab/DemoTiles";
import KnowledgeSearch from "@/components/site/lab/KnowledgeSearch";
import InvoiceAgent from "@/components/site/lab/InvoiceAgent";
import ImpactCalculator from "@/components/site/lab/ImpactCalculator";
import AskDemo from "@/components/landing/AskDemo";
import Backdrop from "@/components/landing/Backdrop";
import { Enquire, EnquireButton } from "@/components/landing/sections";
import { Button, DataTable, Flow, Section, TextLink, Trail } from "@/components/site/ui";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import RelatedReading from "@/components/site/RelatedReading";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/lab");

const LabPage = () => (
  <div className="body-wrapper">
    <main>
      <section className="vx lp ld-hero ld-hero--stage ld-live">
        <Backdrop back={{ src: media.dusk.src }} eager />
        <div className="ld-hero__text">
          <Trail items={[{ label: "Our work", href: "/work" }, { label: "Innovation Lab", href: "/lab" }]} />
          <h1>Don&apos;t take our word for it. Try it</h1>
          <p>Working demos and the designs behind them. Everything here uses sample data, and each demo says what is real and what is simplified.</p>
          <div className="vx-actions">
        <RelatedReading path="/lab" title="Read before you build" />
            <EnquireButton>Book a live demonstration</EnquireButton>
            <Button href="#architectures" variant="glass">See the architectures</Button>
          </div>
        </div>
        <div><AskDemo /><p>Runs live in your browser on a fictional policy library. Change the role and ask again.</p></div>
      </section>
      <div className="vx"><div className="container"><DemoTiles /></div></div>

      <Section id="knowledge-search" title="Knowledge search that respects permissions" intro="Ask about salary increases as an employee, then switch to manager. The answer appears only for people allowed to see it.">
        <KnowledgeSearch />
      </Section>

      <Section id="invoice-agent" tone="tint" title="An invoice agent that knows when to stop" intro="Change the rules and see which invoices the agent posts and which it hands to a person.">
        <InvoiceAgent />
      </Section>

      <Section id="impact" title="Before and after, with your own numbers" intro="Estimate what automating one process would change. Some processes don't justify it, and the calculator will tell you.">
        <ImpactCalculator />
      </Section>

      <Section id="architectures" tone="tint" title="Reference architectures" intro="Starting points for discussion. Each one is adapted to your systems, data and rules.">
        <div className="vx-block">
          <div className="vx-block__head"><h3>Private knowledge assistant</h3><p>Questions answered from your own documents, on infrastructure you control.</p></div>
          <Flow
            boundary="On-premises or private cloud"
            stages={[
              { title: "Collect", items: ["Documents and wikis", "Version and owner", "Access rights"] },
              { title: "Index", items: ["Split into passages", "Keyword and semantic index"] },
              { title: "Answer", items: ["Filter by permission", "Privately hosted model", "Cite each source"] },
              { title: "Review", items: ["User flags a bad answer", "Owner corrects the source"], human: true },
            ]}
            foundation={["Encrypted storage", "Query log", "Test questions run on every change"]}
            caption="Retrieval-augmented generation (RAG) with the model and the data inside one boundary."
          />
          <ol className="vx-walk">
            <li>Each document is stored with its owner, version and access rights.</li>
            <li>A question is matched only against passages the user is allowed to read.</li>
            <li>The model writes an answer from those passages and cites them, or says nothing was found.</li>
            <li>Before any update goes live, a fixed set of test questions checks that answers haven&apos;t got worse.</li>
          </ol>
        </div>
        <div className="vx-block">
          <div className="vx-block__head"><h3>Agent working across business systems</h3><p>An AI agent that handles routine cases in your ERP or CRM and stops at the limits you set.</p></div>
          <Flow
            boundary="Your network and accounts"
            stages={[
              { title: "Trigger", items: ["Email or upload", "New record"] },
              { title: "Read and check", items: ["Extract the fields", "Compare with ERP and CRM"] },
              { title: "Apply rules", items: ["Limits and exceptions", "Confidence threshold"] },
              { title: "Approve", items: ["Person sees the reason", "Accept, change or reject"], human: true },
              { title: "Record", items: ["Write through the API", "Keep the evidence"] },
            ]}
            foundation={["Own service account with minimum rights", "Every step logged", "Stop switch"]}
            caption="The rules sit outside the model, so changing a prompt can't change an approval limit."
          />
          <ol className="vx-walk">
            <li>The agent reads the document and looks up the matching record.</li>
            <li>Ordinary code, not the model, applies limits and duplicate checks.</li>
            <li>Anything outside the rules goes to a person with the reason stated.</li>
            <li>Approved changes are written through the system&apos;s supported interface and logged.</li>
          </ol>
        </div>
        <div className="vx-block">
          <div className="vx-block__head"><h3>AI governance loop</h3><p>How a model is approved, watched and withdrawn.</p></div>
          <Flow
            boundary="Owned by a named person in your organization"
            stages={[
              { title: "Define", items: ["Permitted use", "Data allowed", "Risk level"] },
              { title: "Evaluate", items: ["Accuracy and bias tests", "Security testing"] },
              { title: "Approve", items: ["Business owner", "Risk or security"], human: true },
              { title: "Monitor", items: ["Quality and cost", "Drift and incidents", "Re-test on change"] },
            ]}
            foundation={["Model and prompt versions", "Decision log", "Rollback plan"]}
            caption="The same loop applies to a bought-in model and to one you train."
          />
        </div>
      </Section>

      <Section title="What you can check today" intro="Each capability with something you can look at, and what to ask us to show you live.">
        <DataTable
          head={["Capability", "On this page", "Ask us to show"]}
          rows={[
            ["Generative AI", "Knowledge assistant architecture", "Answers written from your own sample documents"],
            ["Agentic AI", <TextLink key="a" href="#invoice-agent">Invoice agent demo</TextLink>, "An agent working against a test system"],
            ["Enterprise knowledge management", <TextLink key="k" href="#knowledge-search">Knowledge search demo</TextLink>, "Permission checks using your roles"],
            ["Private AI deployment", "On-premises and private cloud design", "Options and costs for your hosting"],
            ["AI integration", "ERP and CRM agent design", "A connection to one of your systems"],
            ["AI governance", "Governance loop", "A sample evaluation report"],
            ["Business automation", <TextLink key="b" href="#impact">Before-and-after calculator</TextLink>, "A baseline for one of your processes"],
          ]}
        />
      </Section>
      <Enquire title="See it with your own data" text="Send us a few non-sensitive sample documents and we'll show you what works and what doesn't." topic="demo" back={{ src: media.hero.src, focus: "50% 60%" }} />
    </main>
    <PageSchema path="/lab" />
    <FooterSection cta={false} />
  </div>
);

export default LabPage;
