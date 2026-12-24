import type { ReactNode } from "react";
import Photo from "@/components/site/Photo";
import { clips, media } from "@/content/media";
import { Icon, type IconName } from "./kit";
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
const List = ({ r }: { r: [IconName, string, string, string?][] }) => <ul className="ph__list">{r.map(([ic, a, b, c]) => <li key={a}><i><Icon n={ic} /></i><span><b>{a}</b><small>{b}</small></span>{c && <b>{c}</b>}</li>)}</ul>;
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

/** Each phone shows one screen and, where there is room, one card beside it. The number is how far down the card sits, in percent. */
export const phones: Record<PhoneId, { screen: () => ReactNode; note: [IconName, Tone, string, string, number] }> = {
  bank: {
    screen: () => (
      <Phone>
        <div className="ph__body">
          <p className="ph__sum"><small>Everyday account</small><strong>$3,204</strong></p>
          <p className="ph__acts">{([["send", "Send"], ["plus", "Add"], ["card", "Cards"]] as [IconName, string][]).map(([i, t], n) => <span key={t}><i className={n ? undefined : "is-on"}><Icon n={i} /></i>{t}</span>)}</p>
          <List r={[["cart", "Greenfield", "Today", "$84"], ["truck", "City Transit", "Today", "$61"], ["store", "Corner Bakery", "Yesterday", "$9"], ["bank", "Salary", "Monday", "$2,480"]]} />
        </div>
      </Phone>
    ),
    note: ["shieldalert", "rose", "Was this you?", "$2,900 in Lisbon", 19],
  },
  shop: {
    screen: () => (
      <Phone over>
        <div className="ph__photo"><Photo src={media.retail.src} focus="84% 60%" sizes="300px" /></div>
        <div className="ph__body"><p className="ph__head"><b>Wool coat</b><small>$189</small></p><p className="ph__sizes">{["S", "M", "L", "XL"].map((s) => <i key={s} className={s === "M" ? "is-on" : undefined}>{s}</i>)}</p><i className="ph__cta">Add to bag</i></div>
      </Phone>
    ),
    note: ["store", "mint", "Ready today", "Queen Street, 4 left", 36],
  },
  jobs: {
    screen: () => (
      <Phone over>
        <Streets />
        <div className="ph__body"><Head a="12 minutes" b="48 Lakeshore Road, dock 3" /><i className="ph__cta">Navigate</i></div>
      </Phone>
    ),
    note: ["check", "mint", "2 of 6 delivered", "On time", 46],
  },
  approve: {
    screen: () => (
      <Phone>
        <div className="ph__body is-mid">
          <i className="ph__big"><Icon n="laptop" /></i>
          <p className="ph__sum"><small>Laptop for Ines Duarte</small><strong>$1,280</strong></p>
          <p className="ph__line"><small>Left in the budget</small><b>$6,400</b></p>
          <i className="ph__cta">Approve</i><i className="ph__cta is-soft">Ask a question</i>
        </div>
      </Phone>
    ),
    note: ["zap", "sand", "11 approved by rule", "All under $200", 17],
  },
  gov: {
    screen: () => (
      <Phone>
        <div className="ph__body">
          <Head a="Business permit" b="With an officer" />
          <ol className="ph__steps"><li className="is-ok"><i><Icon n="check" /></i>Received</li><li className="is-ok"><i><Icon n="check" /></i>Documents checked</li><li className="is-now"><i />Officer review</li><li><i />Decision</li></ol>
          <i className="ph__cta is-soft">Ask a question</i>
        </div>
      </Phone>
    ),
    note: ["calendar", "sky", "Answer by 14 May", "By email and here", 50],
  },
  care: {
    screen: () => (
      <Phone over>
        <div className="ph__photo"><Photo src={media.healthcare.src} focus="62% 24%" sizes="300px" /></div>
        <div className="ph__body"><Head a="Dr. Lena Osei" b="Video visit, today at 10:20" /><i className="ph__cta"><Icon n="video" />Join</i></div>
      </Phone>
    ),
    note: ["file", "mint", "Blood test", "Ready to read", 45],
  },
  learn: {
    screen: () => (
      <Phone over dim>
        <div className="ph__photo"><Photo src={clips.classroom.src} focus="50% 30%" sizes="300px" /><i className="ph__play"><Icon n="play" /></i></div>
        <div className="ph__body"><Head a="How cells take in water" b="Biology 11, 6 minutes" /><p className="ph__bar"><u style={{ width: "42%" }} /></p><i className="ph__cta">Take the quiz</i></div>
      </Phone>
    ),
    note: ["chat", "lilac", "Captions on", "English and French", 40],
  },
};
