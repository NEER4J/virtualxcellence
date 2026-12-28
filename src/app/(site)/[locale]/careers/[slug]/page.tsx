import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SingleCareerSection from "@/components/Careers/SingleCareerSection";
import FooterSection from "@/components/Home/FooterSection";
import SlimHero from "@/components/landing/SlimHero";
import { media } from "@/content/media";
import { openPage } from "@/i18n/server";
import { fill, list } from "@/i18n/text";
import { openRole } from "@/lib/career-posts";
import { pageMeta } from "@/lib/page-meta";
import JsonLd from "@/components/SEO/JsonLd";
import { jobPosting } from "@/lib/schema";

// Always read the current record, so edits and closed roles show at once.
export const dynamic = "force-dynamic";

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, c, locale } = await openPage(params);
  const job = await openRole(locale, slug);
  return job ? pageMeta(`/careers/${slug}`, { title: list(locale, [job.title, job.location || ""].filter(Boolean)), description: job.description || fill(c.pages.career.description, { title: job.title }) }) : {};
}

export default async function CareerPage({ params }: Props) {
  const { slug, c, locale } = await openPage(params);
  const job = await openRole(locale, slug);
  if (!job) notFound();
  const facts = [job.location, c.employment[job.employment_type] || job.employment_type, c.experience[job.experience_level] || job.experience_level, job.department, job.salary_range];
  return (
    <div className="body-wrapper">
      <main>
        <SlimHero back={{ src: media.coffee.src, focus: "50% 24%" }} title={job.title} lead={job.description || undefined} trail={[{ label: c.pages.careers.crumb, href: "/careers" }, { label: job.title, href: `/careers/${job.slug}` }]}>
          <ul className="vx-chips">{facts.filter(Boolean).map((x) => <li key={x}>{x}</li>)}</ul>
        </SlimHero>
        <SingleCareerSection career={job} t={c.pages.career} />
      </main>
      <JsonLd data={jobPosting(job)} />
      <FooterSection />
    </div>
  );
}
