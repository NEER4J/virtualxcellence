import type { HeroSpec } from "../../landing/types";
import { clips, media } from "../../media";

export const leadership = {
  crumb: "القيادة",
  hero: {
    look: "cover", back: { ...clips.boardroom, focus: "50% 40%" },
    title: "اعرف المسؤول قبل أن توقّع",
    lead: "لكل مشروع مسؤول واحد محدد بالاسم. اطّلع على خبرته وقابله أولًا.",
    cards: [
      { tone: "white", label: "كيف تختار", visual: { k: "flow", r: ["اقرأ السيرة الذاتية", "أجرِ المقابلة", "اتصل بمعرّفيه"] } },
      { tone: "dark", label: "اسم واحد في العقد", say: "شخص محدد،| لا قسم كامل." },
      { tone: "glass", label: "من البداية إلى النهاية", say: "المسؤول نفسه| حتى التسليم." },
      { tone: "soft", label: "ليس الشخص المناسب؟", say: "قابل شخصًا آخر| قبل أن تقرر." },
    ],
  } as HeroSpec,
  request: "اطلب ملفات القيادة",
  team: { title: "فريق القيادة", linkedin: "صفحة {name} على LinkedIn" },
  /** Shown while content/company.ts has no leaders. */
  pending: { label: "ملفات القيادة", text: "نجهّز ملفات القيادة لهذه الصفحة.", more: "وإلى أن ننشرها، اسألنا عمن يدير الشركة ومن سيقود عملك." },
  steps: {
    title: "قبل أن يبدأ المدير التقني أو المالي بدوام جزئي",
    intro: "أنت تستعين بخبرة شخص وحسن تقديره، فاختر الشخص نفسه، لا الشركة وحدها.",
    items: [
      { title: "اقرأ السيرة الذاتية", text: "اطّلع على الخلفية المهنية للشخص المرشح." },
      { title: "أجرِ المقابلة", text: "وقابل مرشحًا آخر أيضًا إن أردت." },
      { title: "اتصل بأحد معرّفيه", text: "تحدث إلى شخص سبق أن عمل المرشح لديه." },
      { title: "وثّق الاتفاق كتابةً", text: "اتفق على عدد الأيام في الشهر، وصلاحيات القرار، ومهلة الإشعار." },
    ],
    photos: [{ src: media.paperwork.src, focus: "64% 36%" }, { src: media.meeting.src, focus: "82% 40%" }, { src: media.support.src, focus: "46% 36%" }, { src: media.briefing.src, focus: "42% 40%" }],
  },
  services: "خبرة قيادية، بدوام جزئي",
  enquire: { title: "قابل الأشخاص أولًا", text: "أخبرنا بالعمل الذي يحتاج إلى قائد، ونعرّفك بمن نرشحه لك." },
};
