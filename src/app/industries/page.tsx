import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PageHero, Section } from "@/components/site/ui";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/industries", "Industries", "Technology for finance, retail, industrial, government, healthcare and education organizations.");

const industries = [
  { title: "Finance", href: "/industries/finance", text: "Digital banking, payments, fraud control and compliance reporting." },
  { title: "Retail & E-commerce", href: "/industries/retail", text: "Commerce platforms, inventory, demand forecasting and customer service." },
  { title: "Industrial & Manufacturing", href: "/industries/manufacturing", text: "Predictive maintenance, quality control and supply chain systems." },
  { title: "Government", href: "/industries/government", text: "Online services, document handling and secure hosting." },
  { title: "Healthcare", href: "/industries/healthcare", text: "Patient systems, telemedicine, scheduling and secure data handling." },
  { title: "Education", href: "/industries/education", text: "Learning platforms, virtual classrooms and administration systems." },
];

const IndustriesPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero title="Industries" lead="Every sector has its own systems, rules and pressures. These are the ones we work in most." />
      <Section>
        <ul className="vx-rows">
          {industries.map((i) => (
            <li key={i.href}><h3><Link href={i.href}>{i.title}</Link></h3><p>{i.text}</p></li>
          ))}
        </ul>
      </Section>
    </main>
    <FooterSection />
  </div>
);

export default IndustriesPage;
