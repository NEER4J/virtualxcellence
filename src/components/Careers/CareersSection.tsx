"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowIcon } from "@/components/site/Icons";
import { Section } from "@/components/site/ui";
import { employmentLabels } from "@/content/careers";
import { company } from "@/content/company";
import { createClient } from "@/lib/supabase/client";
import { CareerPost } from "@/types/database.types";

export default function CareersSection() {
  const [careers, setCareers] = useState<CareerPost[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const supabase = createClient();

  const fetchCareers = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("careers_posts")
        .select("*")
        .eq("is_active", true)
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false });
      if (error) throw error;
      setCareers(data || []);
      setStatus("ready");
    } catch (error) {
      console.error("Error fetching careers:", error);
      setStatus("failed");
    }
  }, [supabase]);

  useEffect(() => {
    fetchCareers();
  }, [fetchCareers]);

  return (
    <Section id="open-roles" title="Open roles">
      {status === "loading" && <p role="status">Loading open roles…</p>}
      {status !== "loading" && careers.length === 0 && (
        <div className="vx-empty">
          <h3>{status === "failed" ? "We couldn't load the open roles" : "No open roles right now"}</h3>
          <p>{status === "failed" ? "Please refresh the page, or email us to ask what's open." : "You can still introduce yourself. Send us your CV and tell us what you'd like to work on."}</p>
          <a className="vx-btn vx-btn--primary" href={`mailto:${company.email}?subject=Careers`}>Email us</a>
        </div>
      )}
      {careers.length > 0 && (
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
      )}
    </Section>
  );
}
