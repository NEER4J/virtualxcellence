"use client";
import { useState } from "react";
import Link from "next/link";
import { solutions } from "@/content/solutions";
import { contactHref } from "@/content/topics";

const problems: Record<string, string> = {
  "ai-automation": "Too much manual work",
  "digital-engineering-cloud": "Systems that hold us back",
  "cybersecurity-resilience": "Not sure we're secure",
  "advisory-managed-services": "No senior tech or finance lead",
};

const ProblemPicker = () => {
  const [slug, setSlug] = useState(solutions[0].slug);
  const s = solutions.find((x) => x.slug === slug)!;
  return (
    <div className="h3-pick">
      <div className="h3-pick__opts" role="group" aria-label="What's getting in your way?">
        <h2>What&apos;s getting in your way?</h2>
        {solutions.map((x) => (
          <button key={x.slug} type="button" aria-pressed={x.slug === slug} onClick={() => setSlug(x.slug)}>{problems[x.slug]}</button>
        ))}
      </div>
      <div className="h3-pick__out" aria-live="polite">
        <h3>{s.title}</h3>
        <p>{s.summary}</p>
        <div className="step"><strong>First step: {s.firstStep.title.charAt(0).toLowerCase() + s.firstStep.title.slice(1)}</strong><p>{s.firstStep.text}</p></div>
        <div className="links">
          <Link className="vx-btn vx-btn--inverse" href={contactHref(s.topic)}>Talk to us about this</Link>
          <Link className="vx-link" href={`/solutions/${s.slug}`}>See what&apos;s included</Link>
        </div>
      </div>
    </div>
  );
};

export default ProblemPicker;
