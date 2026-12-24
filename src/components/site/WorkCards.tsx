import Link from "next/link";
import { ArrowIcon } from "./Icons";
import { workPhotos } from "@/content/media";
import { engagements } from "@/content/work";
import { contactHref } from "@/content/topics";
import Photo from "@/components/site/Photo";

/** Photo cards for selected engagements. Without a published case study, a card links to an enquiry. */
const WorkCards = ({ overview }: { overview?: boolean }) => (
  <ul className="lp-work">
    {engagements.map((e) => {
      const href = e.caseStudy ? `/work/${e.slug}` : overview ? "/work" : `${contactHref("references")}&ref=${e.slug}`;
      return (
        <li key={e.slug}>
          <Link href={href}>
            <Photo src={workPhotos[e.slug]} sizes="(max-width: 991px) 100vw, 50vw" />
            <span className="sector">{e.sector}</span>
            <span className="go"><ArrowIcon /></span>
            <div>
              {e.reported && <strong>{e.reported.value}</strong>}
              <h3>{e.title}</h3>
              {e.reported && <p>{e.reported.label}</p>}
              {(!e.reported || !overview) && <p>{e.summary}</p>}
              {!overview && !e.caseStudy && <p className="ask">Ask about this project</p>}
            </div>
          </Link>
        </li>
      );
    })}
  </ul>
);

export default WorkCards;
