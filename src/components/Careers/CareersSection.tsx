import Link from "@/i18n/Link";
import { ArrowIcon } from "@/components/site/Icons";
import Photo from "@/components/site/Photo";
import { Section } from "@/components/site/ui";
import { company } from "@/content/company";
import { media } from "@/content/media";
import { content } from "@/i18n/server";
import type { openRoles } from "@/lib/career-posts";

/** Open roles, written into the page on the server so search engines and people without JavaScript see them. Without any, an invitation to write takes their place. */
const CareersSection = ({ jobs }: { jobs: Awaited<ReturnType<typeof openRoles>> }) => {
  const c = content(), t = c.pages.careers.roles;
  if (!jobs?.length) {
    return (
      <section id="open-roles" className="vx vx-section vx-section--plain">
        <div className="container">
          <div className="vx-hello">
            <div>
              <h2>{t.hello.title}</h2>
              <p>{t.hello.text}</p>
              <ul className="vx-chips">{t.hello.people.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className="vx-btn vx-btn--primary" href={`mailto:${company.email}?subject=${encodeURIComponent(t.subject)}`}>{t.email}</a>
            </div>
            <Photo src={media.pair.src} focus="58% 46%" sizes="(max-width: 991px) 92vw, 620px" />
          </div>
        </div>
      </section>
    );
  }
  return (
    <Section id="open-roles" title={t.title}>
      <ul className="vx-jobs">
        {jobs.map((job) => (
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
    </Section>
  );
};

export default CareersSection;
