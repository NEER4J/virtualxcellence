"use client";
import type { ReactNode } from "react";
import Photo from "@/components/site/Photo";
import { clips, media } from "@/content/media";
import { useUi } from "@/i18n/client";
import { Ic, Icon, Two, type IconName } from "./kit";
import type { Tone } from "./shot-types";

export type PhoneId = "bank" | "shop" | "jobs" | "approve" | "gov" | "care" | "learn";

/** One phone that fills its tile and runs off the bottom edge. */
const Phone = ({ children, over, dim }: { children: ReactNode; over?: boolean; dim?: boolean }) => (
  <div className={`ph${over ? " is-over" : ""}${dim ? " is-dim" : ""}`}>
    <div className="ph__in">
      <p className="ph__status"><b>9:41</b><u /><span><svg viewBox="0 0 18 12"><path d="M1 8h2.6v3.4H1zM5.4 5.6H8v5.8H5.4zM9.8 3.2h2.6v8.2H9.8zM14.2.8h2.6v10.6h-2.6z" /></svg><svg viewBox="0 0 26 12"><rect x=".6" y=".6" width="21.8" height="10.8" rx="3.2" fill="none" stroke="currentColor" strokeOpacity=".45" /><rect x="2.4" y="2.4" width="16" height="7.2" rx="1.7" /><path d="M24 4.2v3.6c.8-.3 1.4-1 1.4-1.8s-.6-1.5-1.4-1.8z" fillOpacity=".5" /></svg></span></p>
      {children}
    </div>
  </div>
);
/** One row for each icon: a name, a line under it and an amount. */
const List = ({ icons, rows }: { icons: IconName[]; rows: string[][] }) => <ul className="ph__list">{rows.map(([a, b, c], i) => <li key={a}><i><Icon n={icons[i]} /></i><span><b>{a}</b><small>{b}</small></span><b>{c}</b></li>)}</ul>;
const Head = ({ a, b }: { a: string; b: string }) => <p className="ph__head"><b>{a}</b><small>{b}</small></p>;

const Streets = () => (
  <svg className="ph__map" viewBox="0 0 220 260" preserveAspectRatio="xMidYMid slice">
    <rect width="220" height="260" fill="#eceae4" />
    <path d="M-10 196c50-12 80 10 130 0s70-26 110-18v90H-10z" fill="#cfe0e8" /><path d="M136 34h58v52h-58zM18 48h34v40H18z" fill="#d7e3cf" />
    <g stroke="#fff" strokeWidth="8" fill="none"><path d="M-5 108h230M66-5v204M126-5v200M-5 28h230M-5 164h230M-5 250 226 52" /></g>
    <path d="M54 176v-68h72V74h36" fill="none" stroke="#101011" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    <circle cx="54" cy="176" r="8" fill="#fff" stroke="#101011" strokeWidth="4.5" /><path d="M162 42c-10 0-17 7.4-17 16.4C145 70 162 85 162 85s17-15 17-26.6C179 49.4 172 42 162 42z" fill="#db1f2b" /><circle cx="162" cy="58.5" r="5.6" fill="#fff" />
  </svg>
);

/** The card beside the phone: its icon, its colour and how far down it sits, in percent. */
const notes: Record<PhoneId, [IconName, Tone, number]> = {
  bank: ["shieldalert", "rose", 19], shop: ["store", "mint", 36], jobs: ["check", "mint", 46], approve: ["zap", "sand", 17], gov: ["calendar", "sky", 50], care: ["file", "mint", 45], learn: ["chat", "lilac", 40],
};

type Texts = ReturnType<typeof useUi>["phones"];

const screens: { [K in PhoneId]: (t: Texts[K]) => ReactNode } = {
  bank: (t) => (
    <Phone>
      <div className="ph__body">
        <p className="ph__sum"><small>{t.account}</small><strong>{t.balance}</strong></p>
        <p className="ph__acts">{([["send", t.send], ["plus", t.add], ["card", t.cards]] as [IconName, string][]).map(([i, x], n) => <span key={x}><i className={n ? undefined : "is-on"}><Icon n={i} /></i>{x}</span>)}</p>
        <List icons={["cart", "truck", "store", "bank"]} rows={t.rows} />
      </div>
    </Phone>
  ),
  shop: (t) => (
    <Phone over>
      <div className="ph__photo"><Photo src={media.retail.src} focus="84% 60%" sizes="300px" /></div>
      <div className="ph__body"><Head a={t.item} b={t.price} /><p className="ph__sizes">{t.sizes.map((s, i) => <i key={s} className={i === 1 ? "is-on" : undefined}>{s}</i>)}</p><i className="ph__cta">{t.add}</i></div>
    </Phone>
  ),
  jobs: (t) => (
    <Phone over>
      <Streets />
      <div className="ph__body"><Head a={t.time} b={t.place} /><i className="ph__cta">{t.go}</i></div>
    </Phone>
  ),
  approve: (t) => (
    <Phone>
      <div className="ph__body is-mid">
        <i className="ph__big"><Icon n="laptop" /></i>
        <p className="ph__sum"><small>{t.item}</small><strong>{t.price}</strong></p>
        <p className="ph__line"><small>{t.budget}</small><b>{t.left}</b></p>
        <i className="ph__cta">{t.yes}</i><i className="ph__cta is-soft">{t.question}</i>
      </div>
    </Phone>
  ),
  gov: (t) => (
    <Phone>
      <div className="ph__body">
        <Head a={t.title} b={t.state} />
        <ol className="ph__steps">{t.steps.map((x, i) => <li key={x} className={i < 2 ? "is-ok" : i === 2 ? "is-now" : undefined}><i>{i < 2 && <Icon n="check" />}</i>{x}</li>)}</ol>
        <i className="ph__cta is-soft">{t.question}</i>
      </div>
    </Phone>
  ),
  care: (t) => (
    <Phone over>
      <div className="ph__photo"><Photo src={media.healthcare.src} focus="62% 24%" sizes="300px" /></div>
      <div className="ph__body"><Head a={t.name} b={t.when} /><i className="ph__cta"><Icon n="video" />{t.join}</i></div>
    </Phone>
  ),
  learn: (t) => (
    <Phone over dim>
      <div className="ph__photo"><Photo src={clips.classroom.src} focus="50% 30%" sizes="300px" /><i className="ph__play"><Icon n="play" /></i></div>
      <div className="ph__body"><Head a={t.title} b={t.about} /><p className="ph__bar"><u style={{ width: "42%" }} /></p><i className="ph__cta">{t.quiz}</i></div>
    </Phone>
  ),
};

/** A phone with one screen, and one card beside it where there is room. The texts are in ui.phones. */
const PhoneShot = ({ id }: { id: PhoneId }) => {
  const texts = useUi().phones, [title, text] = texts[id].note, [icon, tone, top] = notes[id];
  return (
    <>
      {(screens[id] as (t: Texts[PhoneId]) => ReactNode)(texts[id])}
      <p className="sh-beside" style={{ top: `${top}%` }}><Ic n={icon} tone={tone} /><Two a={title} b={text} /></p>
    </>
  );
};

export default PhoneShot;
