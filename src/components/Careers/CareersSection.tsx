import Link from "next/link";
import { ArrowIcon } from "@/components/site/Icons";
import { Section } from "@/components/site/ui";
import { employmentLabels } from "@/content/careers";
import { company } from "@/content/company";
import { createClient } from "@/lib/supabase/server";
import type { CareerPost } from "@/types/database.types";

/** Null when the list can't be read, so the page can say so. */
const openRoles = async (): Promise<CareerPost[] | null> => {
  try {
    const { data, error } = await createClient().from("careers_posts").select("*").eq("is_active", true).order("is_featured", { ascending: false }).order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("Careers: could not read open roles:", error instanceof Error ? error.message : error);
    return null;
  }
};

/** Open roles, written into the page on the server so search engines and people without JavaScript see them. */
export default async function CareersSection() {
  const careers = await openRoles();
  return (
    <Section id="open-roles" title="Open roles">
      {careers?.length ? (
        <ul className="vx-jobs">
          {careers.map((job) => (
            <li key={job.id}>
              <Link href={`/careers/${job.slug}`}>
                <div>
                  <h3>{job.title}</h3>
                  {job.description && <p>{job.description}</p>}
                  <ul className="vx-chips">
                    {[job.location, employmentLabels[job.employment_type] || job.employment_type, job.department].filter(Boolean).map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>
                <span className="go"><ArrowIcon /></span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="vx-empty">
          <h3>{careers ? "No open roles right now" : "We couldn't load the open roles"}</h3>
          <p>{careers ? "You can still introduce yourself. Send us your CV and tell us what you'd like to work on." : "Please try again in a few minutes, or email us to ask what's open."}</p>
          <a className="vx-btn vx-btn--primary" href={`mailto:${company.email}?subject=Careers`}>Email us</a>
        </div>
      )}
    </Section>
  );
}
