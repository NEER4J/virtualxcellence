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
  request: "قابل مسؤول مشروعك",
  team: { title: "فريق القيادة", linkedin: "صفحة {name} على LinkedIn" },
  /** What the named lead of a project does. Shown above the steps. */
  lead: {
    title: "شخص واحد مسؤول عن مشروعك",
    text: "يتولى المسؤول نفسه مشروعك من أول اجتماع إلى التسليم، فتعرف دائمًا بمن تتصل.",
    points: ["يتفق معك كتابةً على النطاق والسعر والمواعيد", "يعرض عليك برنامجًا يعمل على مراحل قصيرة", "ينبّهك إلى المخاطر مبكرًا ويضع القرارات بين يديك", "يسلّمك الشفرة المصدرية والوثائق والحسابات باسمك"],
    note: "المسؤول نفسه حتى التسليم.",
    photos: [{ src: media.advisor.src, focus: "22% 30%" }, { src: media.pair.src, focus: "58% 46%" }, { src: media.workshop.src, focus: "78% 50%" }],
  },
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
