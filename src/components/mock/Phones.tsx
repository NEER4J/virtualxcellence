import type { ReactNode } from "react";
import Photo from "@/components/site/Photo";
import { clips, media } from "@/content/media";
import { Cell, Face, Icon, type IconName } from "./kit";

export type PhoneId = "bank" | "shop" | "jobs" | "approve" | "gov" | "care" | "learn";

const Phone = ({ tabs, on = 0, children, full }: { tabs?: IconName[]; on?: number; children: ReactNode; full?: boolean }) => (
  <div className={`ph${full ? " is-full" : ""}`}>
    <div className="ph__in">
      <p className="ph__status"><b>9:41</b><span><svg viewBox="0 0 18 12"><path d="M1 8h2.6v3.4H1zM5.4 5.6H8v5.8H5.4zM9.8 3.2h2.6v8.2H9.8zM14.2.8h2.6v10.6h-2.6z" /></svg><Icon n="wifi" /><svg viewBox="0 0 26 12"><rect x=".6" y=".6" width="21.8" height="10.8" rx="3.2" fill="none" stroke="currentColor" strokeOpacity=".45" /><rect x="2.4" y="2.4" width="16" height="7.2" rx="1.7" /><path d="M24 4.2v3.6c.8-.3 1.4-1 1.4-1.8s-.6-1.5-1.4-1.8z" fillOpacity=".5" /></svg></span></p>
      <div className="ph__body">{children}</div>
      {tabs && <p className="ph__tabs">{tabs.map((t, i) => <span key={t} className={i === on ? "is-on" : undefined}><Icon n={t} /></span>)}</p>}
      <u className="ph__bar" />
    </div>
  </div>
);
const Row = ({ x, r }: { x: string; r: string }) => <li><Cell x={x} /><span className="ph__r"><Cell x={r} /></span></li>;
const Title = ({ children, back, icon }: { children: ReactNode; back?: boolean; icon?: IconName }) => <p className="ph__title">{back && <Icon n="right" />}<b>{children}</b>{icon && <Icon n={icon} />}</p>;

const Streets = () => (
  <svg className="ph__map" viewBox="0 0 220 190" preserveAspectRatio="xMidYMid slice">
    <rect width="220" height="190" fill="#eceae4" />
    <path d="M-10 150C40 138 70 160 120 150s70-26 110-18v70H-10z" fill="#cfe0e8" /><path d="M136 18h58v44h-58zM18 26h34v36H18z" fill="#d7e3cf" />
    <g stroke="#fff" strokeWidth="7" fill="none"><path d="M-5 78h230M62-5v150M126-5v148M-5 14h230M-5 120h230" /><path d="M-5 190 226 34" strokeWidth="10" /></g>
    <g stroke="#fff" strokeWidth="3.4" fill="none"><path d="M30-5v140M94-5v148M160-5v138M194-5v130M-5 46h230M-5 98h230" /></g>
    <path d="M44 132V98h50V72h66v-6" fill="none" stroke="#101011" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
    <circle cx="44" cy="132" r="7" fill="#fff" stroke="#101011" strokeWidth="4" /><path d="M160 40c-9 0-15 6.5-15 14.5C145 65 160 78 160 78s15-13 15-23.5C175 46.5 169 40 160 40z" fill="#db1f2b" /><circle cx="160" cy="54.5" r="5" fill="#fff" />
  </svg>
);

export const screens: Record<PhoneId, () => ReactNode> = {
  bank: () => (
    <>
      <Phone tabs={["home", "card", "pie", "user"]}>
        <Title icon="bell">Good morning, Maya</Title>
        <div className="ph__card is-ink"><small>Everyday account</small><strong>$3,204.18</strong></div>
        <p className="ph__acts">{([["send", "Send"], ["plus", "Add"], ["receipt", "Bills"], ["card", "Cards"]] as [IconName, string][]).map(([i, t]) => <span key={t}><i><Icon n={i} /></i>{t}</span>)}</p>
        <p className="ph__label">Today<em>See all</em></p>
        <ul><Row x="^cart:Greenfield|Contactless" r="$84.20" /><Row x="^truck:City Transit|Monthly pass" r="$61.00" /><Row x="^bank:Salary|Northwind Ltd" r="+$2,480" /></ul>
      </Phone>
      <Phone>
        <Title back>Check a payment</Title>
        <div className="ph__ask"><i><Icon n="shieldalert" /></i><b>Was this you?</b><p>We paused a payment that looks different from your usual spending.</p></div>
        <dl><div><dt>Amount</dt><dd>$2,900.00</dd></div><div><dt>Shop</dt><dd>Lumen Travel</dd></div><div><dt>Where</dt><dd>Lisbon, online</dd></div><div><dt>Card</dt><dd>•••• 4417</dd></div></dl>
        <p className="ph__two"><i>No, block it</i><i className="is-ink">Yes, it was me</i></p>
        <small className="ph__fine">No money moves until you answer.</small>
      </Phone>
    </>
  ),
  shop: () => (
    <>
      <Phone full>
        <div className="ph__photo"><Photo src={media.retail.src} focus="84% 60%" sizes="260px" /><span><Icon n="right" /></span><span><Icon n="love" /></span></div>
        <div className="ph__sheet"><p className="ph__price"><b>Wool blend coat</b><b>$189</b></p><small>Burnt orange · 212 reviews</small>
          <p className="ph__sizes">{["XS", "S", "M", "L", "XL"].map((s) => <i key={s} className={s === "M" ? "is-on" : s === "XS" ? "is-out" : undefined}>{s}</i>)}</p>
          <p className="ph__stock"><Icon n="store" />Queen Street: 4 left in M</p><i className="ph__cta">Add to bag</i></div>
      </Phone>
      <Phone tabs={["home", "search", "bag", "user"]} on={2}>
        <Title>Your bag</Title>
        <ul className="ph__bag"><li><Photo src={media.retail.src} focus="84% 60%" sizes="80px" /><Cell x="Wool blend coat|Orange, M" /><b>$189</b></li><li><i className="mk-tile"><Icon n="tag" /></i><Cell x="Ribbed scarf|Charcoal" /><b>$45</b></li></ul>
        <dl><div><dt>Items</dt><dd>$234.00</dd></div><div><dt>Collect in store</dt><dd>Free</dd></div><div className="is-total"><dt>Total</dt><dd>$234.00</dd></div></dl>
        <p className="ph__stock"><Icon n="clock" />Ready today from 15:00</p>
        <i className="ph__cta">Pay $234.00</i>
      </Phone>
    </>
  ),
  jobs: () => (
    <>
      <Phone full>
        <Streets />
        <div className="ph__sheet"><p className="ph__price"><b>Next stop</b><b>12 min</b></p>
          <Cell x="^pin:48 Lakeshore Road|Oakville, dock 3" />
          <dl><div><dt>Window</dt><dd>11:00 to 12:00</dd></div><div><dt>Items</dt><dd>14 boxes</dd></div></dl>
          <p className="ph__two"><i>Call</i><i className="is-ink">Navigate</i></p></div>
      </Phone>
      <Phone tabs={["list", "map", "chat", "user"]}>
        <Title icon="filter">Today, 6 stops</Title>
        <div className="ph__meter"><p><b>2 of 6 done</b><small>On time</small></p><i><u style={{ width: "34%" }} /></i></div>
        <ul><Row x="^check:09:00|Harris Supply" r="+Signed" /><Row x="^check:10:10|Bay 7, Milton" r="+Signed" /><Row x="^truck:11:30|Oakville, dock 3" r="~Next" /><Row x="^pin:13:00|Burlington, Reid" r="=Later" /><Row x="^pin:14:15|Steelcity" r="=Later" /></ul>
      </Phone>
    </>
  ),
  approve: () => (
    <>
      <Phone tabs={["inbox", "search", "bars", "user"]}>
        <Title icon="filter">Approvals</Title>
        <p className="ph__seg"><span className="is-on">Waiting 4</span><span>Done</span></p>
        <ul><Row x="@Ines Duarte|Laptop, $1,280" r="~Today" /><Row x="@Omar Haddad|Leave, 3 days" r="=Fri" /><Row x="@Priya Nair|Travel, Calgary" r="=Mon" /><Row x="@Tom Becker|Software renewal" r="!Late" /></ul>
        <p className="ph__stock"><Icon n="zap" />11 small requests were approved by rule</p>
      </Phone>
      <Phone>
        <Title back>Request 4182</Title>
        <div className="ph__meta"><Face name="Ines Duarte" /><Cell x="Ines Duarte|Design, Toronto" /></div>
        <dl><div><dt>14&quot; laptop</dt><dd>$1,180</dd></div><div><dt>Dock</dt><dd>$100</dd></div><div className="is-total"><dt>Total</dt><dd>$1,280</dd></div></dl>
        <div className="ph__meter"><p><b>Team budget</b><small>$6,400 left</small></p><i><u style={{ width: "58%" }} /></i></div>
        <p className="ph__stock"><Icon n="check" />Within policy, supplier approved</p>
        <p className="ph__two"><i>Ask</i><i className="is-ink">Approve</i></p>
      </Phone>
    </>
  ),
  gov: () => (
    <>
      <Phone tabs={["home", "file", "calendar", "user"]}>
        <Title icon="globe">My services</Title>
        <div className="ph__card"><small>Business permit 3307</small><b>With an officer</b><i className="ph__line"><u style={{ width: "66%" }} /></i><small>Answer expected by 14 May</small></div>
        <p className="ph__label">Start something</p>
        <ul><Row x="^refresh:Renew a permit|About 4 minutes" r="" /><Row x="^calendar:Book an appointment|Next free: Tuesday" r="" /><Row x="^receipt:Pay a fee|Card or bank" r="" /><Row x="^file:Get a certificate|Sent as PDF" r="" /></ul>
      </Phone>
      <Phone>
        <Title back>Permit 3307</Title>
        <ol className="ph__steps"><li className="is-ok"><Icon n="check" /><Cell x="Received|6 May, 10:02" /></li><li className="is-ok"><Icon n="check" /><Cell x="Documents checked|6 May, 10:03" /></li><li className="is-now"><Icon n="user" /><Cell x="Officer review|One signature is unclear" /></li><li><Icon n="mail" /><Cell x="Decision|By email and here" /></li></ol>
        <div className="ph__card is-soft"><b>We need one thing</b><small>Please send page 2 again. The signature is blurred.</small></div>
        <i className="ph__cta"><Icon n="camera" />Take a photo</i>
      </Phone>
    </>
  ),
  care: () => (
    <>
      <Phone tabs={["home", "calendar", "chat", "user"]}>
        <Title icon="bell">Hello, Aisha</Title>
        <div className="ph__card is-ink"><small>Next visit, Tuesday 10:20</small><p className="ph__meta"><Photo src={media.healthcare.src} focus="62% 24%" sizes="90px" /><Cell x="Dr. Lena Osei|Video, 15 minutes" /></p><i className="ph__cta is-white"><Icon n="video" />Join video visit</i></div>
        <p className="ph__label">Your care</p>
        <ul><Row x="^file:Blood test|Ready to read" r="+New" /><Row x="^heart:Repeat prescription|2 refills left" r="=Order" /><Row x="^receipt:Statement|Covered by plan" r="$0" /></ul>
      </Phone>
      <Phone>
        <Title back>Book a visit</Title>
        <p className="ph__days">{["12", "13", "14", "15", "16"].map((d, i) => <span key={d} className={i === 1 ? "is-on" : undefined}><small>{["Mon", "Tue", "Wed", "Thu", "Fri"][i]}</small><b>{d}</b></span>)}</p>
        <p className="ph__label">Morning</p>
        <p className="ph__slots">{["09:00", "09:20", "10:20", "10:40", "11:00", "11:40"].map((t) => <i key={t} className={t === "10:20" ? "is-on" : t[1] === "9" ? "is-out" : undefined}>{t}</i>)}</p>
        <p className="ph__label">How</p>
        <ul><Row x="^video:Video visit|From home" r="+Chosen" /><Row x="^building:In the clinic|Room 4" r="" /></ul>
        <i className="ph__cta">Book Tuesday, 10:20</i>
      </Phone>
    </>
  ),
  learn: () => (
    <>
      <Phone full>
        <div className="ph__photo is-video"><Photo src={clips.classroom.src} focus="50% 30%" sizes="260px" /><em>The cell is surrounded by a thin membrane.</em></div>
        <div className="ph__sheet"><b>How cells take in water</b><small>Biology 11, lesson 14 · 6 min</small><i className="ph__line"><u style={{ width: "42%" }} /></i>
          <p className="ph__acts">{([["chat", "Captions"], ["file", "Read"], ["headphones", "Listen"], ["download", "Offline"]] as [IconName, string][]).map(([i, t], n) => <span key={t}><i className={n ? undefined : "is-on"}><Icon n={i} /></i>{t}</span>)}</p>
          <p className="ph__stock"><Icon n="globe" />Captions in English and French</p><i className="ph__cta">Next: short quiz</i></div>
      </Phone>
      <Phone tabs={["home", "book", "chat", "user"]}>
        <Title icon="search">My courses</Title>
        <ul><Row x="^leaf:Biology 11|Lesson 14" r="%82" /><Row x="^bars:Algebra|Quiz on Friday" r="%64" /><Row x="^landmark:History|New unit" r="%12" /></ul>
        <p className="ph__label">This week</p>
        <ul><Row x="^calendar:Lab report|Due Thursday" r="~Due" /><Row x="^check:Reading, unit 6|Handed in" r="+Done" /></ul>
      </Phone>
    </>
  ),
};

/** Two connected screens of the same app. */
const Phones = ({ v }: { v: PhoneId }) => <div className="mk-phones">{screens[v]()}</div>;

export default Phones;
