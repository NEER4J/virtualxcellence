import type { HeroSpec } from "../../landing/types";
import { clips, media } from "../../media";

export const leadership = {
  crumb: "Leadership",
  hero: {
    look: "cover", back: { ...clips.boardroom, focus: "50% 40%" },
    title: "Know who is accountable before you sign",
    lead: "Every engagement has one named lead. You can see their background and meet them first.",
    cards: [
      { tone: "white", label: "How you choose", visual: { k: "flow", r: ["Read the CV", "Interview them", "Call a reference"] } },
      { tone: "dark", label: "One name on the contract", say: "Not a department.| A person." },
      { tone: "glass", label: "From start to finish", say: "The same lead| until handover." },
      { tone: "soft", label: "Not the right match?", say: "Meet someone else| before you decide." },
    ],
  } as HeroSpec,
  request: "Meet your project lead",
  team: { title: "Our leadership team", linkedin: "{name} on LinkedIn" },
  /** What the named lead of a project does. Shown above the steps. */
  lead: {
    title: "One person answers for your project",
    text: "The same named lead is responsible from the first meeting to handover, so you always know who to call.",
    points: ["Agrees scope, price and dates with you in writing", "Shows you working software in short stages", "Raises risks early and brings you the decisions", "Hands over code, documents and accounts in your name"],
    note: "The same lead until handover.",
    photos: [{ src: media.advisor.src, focus: "22% 30%" }, { src: media.pair.src, focus: "58% 46%" }, { src: media.workshop.src, focus: "78% 50%" }],
  },
  steps: {
    title: "Before a fractional CTO or CFO starts",
    intro: "You're hiring a person's judgement, so choose the person and not just the company.",
    items: [
      { title: "Read the CV", text: "See the professional background of the person proposed." },
      { title: "Interview them", text: "Meet an alternative too, if you want one." },
      { title: "Call a reference", text: "Speak to someone they've worked for." },
      { title: "Put it in writing", text: "Agree days per month, decision rights and notice period." },
    ],
    photos: [{ src: media.paperwork.src, focus: "64% 36%" }, { src: media.meeting.src, focus: "82% 40%" }, { src: media.support.src, focus: "46% 36%" }, { src: media.briefing.src, focus: "42% 40%" }],
  },
  services: "Senior help, part time",
  enquire: { title: "Meet the people first", text: "Tell us what you need led. We'll introduce the person we'd put forward." },
};
