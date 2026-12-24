import Link from "next/link";
import { engagements } from "@/content/work";
import { contactHref } from "@/content/topics";

const WorkCards = () => (
  <ul className="vx-work">
    {engagements.map((e) => (
      <li key={e.slug}>
        <span className="sector">{e.sector}</span>
        <h3>{e.title}</h3>
        <p>{e.summary}</p>
        {e.reported && (
          <div className="result">
            <strong>{e.reported.value}</strong>
            <span>{e.reported.label}</span>
          </div>
        )}
        <Link className="vx-link" href={e.caseStudy ? `/work/${e.slug}` : `${contactHref("references")}&ref=${e.slug}`}>
          {e.caseStudy ? "Read the case study" : "Ask about this project"}
        </Link>
      </li>
    ))}
  </ul>
);

export default WorkCards;
