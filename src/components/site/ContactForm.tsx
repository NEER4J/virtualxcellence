"use client";
import { useState } from "react";
import { topics, type Topic } from "@/content/topics";

const timelines = ["As soon as possible", "Within three months", "Later this year or next", "Just exploring"];

/** compact: name, email, organization and message only. The topic comes from the page. */
const ContactForm = ({ topic, reference, compact }: { topic?: Topic; reference?: string; compact?: boolean }) => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(Array.from(new FormData(form).entries()).map(([k, v]) => [k, String(v).trim()]));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/send-email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error);
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "");
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="vx-success" role="status">
        <h3>Message sent</h3>
        <p>Thank you. We&apos;ll reply to the email address you gave us.</p>
        <button type="button" className="vx-btn vx-btn--secondary" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="vx-form" onSubmit={onSubmit}>
      <label className="vx-field"><span>Name</span><input name="name" required maxLength={120} autoComplete="name" /></label>
      <label className="vx-field"><span>Work email</span><input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label className={`vx-field${compact ? " wide" : ""}`}><span>Organization</span><input name="company" required maxLength={160} autoComplete="organization" /></label>
      {compact && <input type="hidden" name="topic" value={topic || "project"} />}
      {!compact && <><label className="vx-field"><span>Country</span><input name="country" required maxLength={80} autoComplete="country-name" /></label>
      <label className="vx-field"><span>Phone <small>(optional)</small></span><input name="phone" type="tel" maxLength={40} autoComplete="tel" /></label>
      <label className="vx-field">
        <span>When do you need this?</span>
        <select name="timeline" defaultValue={timelines[3]}>{timelines.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label className="vx-field wide">
        <span>What is this about?</span>
        <select name="topic" defaultValue={topic || "project"}>
          {(Object.keys(topics) as Topic[]).map((t) => <option key={t} value={t}>{topics[t]}</option>)}
        </select>
      </label></>}
      <label className="vx-field wide">
        <span>What are you trying to fix or build?</span>
        <textarea name="message" required maxLength={5000} defaultValue={reference ? `About your project "${reference}": ` : ""} />
      </label>
      <div className="wide">
        <button type="submit" className="vx-btn vx-btn--primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
        {status === "failed" && (
          <p role="alert" className="error">
            Your message wasn&apos;t sent{error ? ` (${error})` : ""}. Please try again, or email info@virtualxcellence.com.
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
