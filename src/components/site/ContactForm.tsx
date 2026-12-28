"use client";
import { useState } from "react";
import { company } from "@/content/company";
import { topicKeys, type Topic } from "@/content/topics";
import { useLocale, useUi } from "@/i18n/client";
import { fill } from "@/i18n/text";

/** compact: name, email, organization and message only. The topic comes from the page. */
const ContactForm = ({ topic, reference, compact }: { topic?: Topic; reference?: string; compact?: boolean }) => {
  const ui = useUi(), t = ui.form, locale = useLocale();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(Array.from(new FormData(form).entries()).map(([k, v]) => [k, String(v).trim()]));
    setStatus("sending");
    try {
      const res = await fetch("/api/send-email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, locale }) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="vx-success" role="status">
        <h3>{t.sent}</h3>
        <p>{t.thanks}</p>
        <button type="button" className="vx-btn vx-btn--secondary" onClick={() => setStatus("idle")}>{t.another}</button>
      </div>
    );
  }

  return (
    <form className="vx-form" onSubmit={onSubmit}>
      <label className="vx-field"><span>{t.name}</span><input name="name" required maxLength={120} autoComplete="name" /></label>
      <label className="vx-field"><span>{t.email}</span><input name="email" type="email" dir="ltr" required maxLength={200} autoComplete="email" /></label>
      <label className={`vx-field${compact ? " wide" : ""}`}><span>{t.organization}</span><input name="company" required maxLength={160} autoComplete="organization" /></label>
      {compact && <input type="hidden" name="topic" value={topic || "project"} />}
      {!compact && <><label className="vx-field"><span>{t.country}</span><input name="country" required maxLength={80} autoComplete="country-name" /></label>
      <label className="vx-field"><span>{t.phone} <small>{t.optional}</small></span><input name="phone" type="tel" dir="ltr" maxLength={40} autoComplete="tel" /></label>
      <label className="vx-field">
        <span>{t.when}</span>
        <select name="timeline" defaultValue={t.timelines[3]}>{t.timelines.map((x) => <option key={x}>{x}</option>)}</select>
      </label>
      <label className="vx-field wide">
        <span>{t.about}</span>
        <select name="topic" defaultValue={topic || "project"}>
          {topicKeys.map((k) => <option key={k} value={k}>{ui.topics[k]}</option>)}
        </select>
      </label></>}
      <label className="vx-field wide">
        <span>{t.message}</span>
        <textarea name="message" required maxLength={5000} defaultValue={reference ? fill(t.reference, { title: reference }) : ""} />
      </label>
      <div className="wide">
        <button type="submit" className="vx-btn vx-btn--primary" disabled={status === "sending"}>{status === "sending" ? t.sending : ui.send}</button>
        {status === "failed" && (
          <p role="alert" className="error">
            {fill(t.failed, { email: company.email })}
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
