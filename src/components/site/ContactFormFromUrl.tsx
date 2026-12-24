"use client";
import { useEffect, useState } from "react";
import { isTopic, type Topic } from "@/content/topics";
import ContactForm from "./ContactForm";

/** Contact form that reads ?topic= and ?ref= in the browser, so the page itself can be cached. */
const ContactFormFromUrl = ({ projects }: { projects: Record<string, string> }) => {
  const [start, setStart] = useState<{ topic?: Topic; reference?: string }>({});
  useEffect(() => {
    const query = new URLSearchParams(window.location.search || window.location.hash.split("?")[1] || "");
    const topic = query.get("topic") || undefined;
    if (isTopic(topic) || query.get("ref")) setStart({ topic: isTopic(topic) ? topic : undefined, reference: projects[query.get("ref") || ""] });
  }, [projects]);
  return <ContactForm key={`${start.topic}-${start.reference}`} {...start} />;
};

export default ContactFormFromUrl;
