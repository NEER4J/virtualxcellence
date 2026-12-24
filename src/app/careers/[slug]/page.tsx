import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SingleCareerSection from "@/components/Careers/SingleCareerSection";
import FooterSection from "@/components/Home/FooterSection";
import SlimHero from "@/components/landing/SlimHero";
import { employmentLabels, experienceLabels } from "@/content/careers";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";
import { createClient } from "@/lib/supabase/server";
import type { CareerPost } from "@/types/database.types";
import JsonLd from "@/components/SEO/JsonLd";
import { jobPosting } from "@/lib/schema";

// Always read the current record, so edits and closed roles show at once.
export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

const getCareer = async (slug: string): Promise<CareerPost | null> => {
  const { data } = await createClient().from("careers_posts").select("*").eq("slug", slug).eq("is_active", true).single();
  return data;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await getCareer(slug);
  return job ? pageMeta(`/careers/${slug}`, { title: `${job.title}${job.location ? `, ${job.location}` : ""}`, description: job.description || `Apply for the ${job.title} role at Virtual Xcellence. See what you would work on, what we look for and how to apply.` }) : {};
}

export default async function CareerPage({ params }: Props) {
  const job = await getCareer((await params).slug);
  if (!job) notFound();
  const facts = [job.location, employmentLabels[job.employment_type] || job.employment_type, experienceLabels[job.experience_level] || job.experience_level, job.department, job.salary_range];
  return (
    <div className="body-wrapper">
      <main>
        <SlimHero back={{ src: media.coffee.src, focus: "50% 24%" }} title={job.title} lead={job.description || undefined} trail={[{ label: "Careers", href: "/careers" }, { label: job.title, href: `/careers/${job.slug}` }]}>
          <ul className="vx-chips">{facts.filter(Boolean).map((x) => <li key={x}>{x}</li>)}</ul>
        </SlimHero>
        <SingleCareerSection career={job} />
      </main>
      <JsonLd data={jobPosting(job)} />
      <FooterSection />
    </div>
  );
}
