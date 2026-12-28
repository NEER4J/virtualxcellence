import Link from "@/i18n/Link";
import { ArrowIcon } from "@/components/site/Icons";
import { Section } from "@/components/site/ui";
import { company } from "@/content/company";
import { content, getLocale } from "@/i18n/server";
import { openRoles } from "@/lib/career-posts";

/** Open roles, written into the page on the server so search engines and people without JavaScript see them. */
export default async function CareersSection() {
  const c = content(), t = c.pages.careers.roles, careers = await openRoles(getLocale());
  const empty = careers ? t.none : t.failed;
  return (
    <Section id="open-roles" title={t.title}>
      {careers?.length ? (
        <ul className="vx-jobs">
          {careers.map((job) => (
            <li key={job.id}>
              <Link href={`/careers/${job.slug}`}>
                <div>
                  <h3>{job.title}</h3>
                  {job.description && <p>{job.description}</p>}
                  <ul className="vx-chips">
                    {[job.location, c.employment[job.employment_type] || job.employment_type, job.department].filter(Boolean).map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>
                <span className="go"><ArrowIcon /></span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="vx-empty">
          <h3>{empty.title}</h3>
          <p>{empty.text}</p>
          <a className="vx-btn vx-btn--primary" href={`mailto:${company.email}?subject=${encodeURIComponent(t.subject)}`}>{t.email}</a>
        </div>
      )}
    </Section>
  );
}
