import type { HeroSpec } from "../../landing/types";
import { media } from "../../media";
import { principleShots } from "../shots-company";

export const about = {
  crumb: "من نحن",
  /** {year}, {years} and {offices} are filled in from content/company.ts. */
  hero: {
    look: "cover", veil: true, back: { src: media.gulfLead.src, focus: "58% 22%" },
    title: "نبني تقنيات الأعمال ونشغّلها منذ عام {year}",
    lead: "نطور البرمجيات، وندمج الذكاء الاصطناعي في الأنظمة القائمة، ونؤمّنها، ونقدم المشورة لمن يديرونها.",
    cards: [
      { tone: "white", label: "من هنا بدأنا: الهند", big: "{year}" },
      { tone: "dark", label: "مكاتب، ومقرنا الرئيسي في ميسيساغا", big: "{offices}", href: "/about/locations" },
      { tone: "glass", label: "كيف نعمل", say: "مسؤول واحد محدد بالاسم،| من أول اجتماع إلى التسليم." },
      { tone: "soft", label: "تريد التحقق منا؟", say: "ابدأ بالحقائق| التي يحتاج إليها فريق المشتريات لديك.", href: "/about/credentials" },
    ],
  } as HeroSpec,
  leadership: "تعرّف على القيادة",
  credentials: "تحقق من اعتماداتنا",
  history: { title: "تاريخنا", intro: "تأسست الشركة في الهند، ومقرها الرئيسي في كندا، وتعمل منذ {years} سنة." },
  rules: {
    title: "ست قواعد نلتزم بها",
    items: [
      { title: "مسؤول واحد", text: "لكل مشروع شخص محدد بالاسم، يتحمل مسؤولية النتيجة ويبقى حتى التسليم.", visual: principleShots[0] },
      { title: "الأدلة قبل الادعاءات", text: "نسجل أرقام البداية أولًا، ليتمكن غيرنا من التحقق من النتائج.", visual: principleShots[1] },
      { title: "القرار المهم للإنسان", text: "تتولى الأتمتة المعاملات المعتادة، أما القرارات المؤثرة فتُحال إلى موظف.", visual: principleShots[2] },
      { title: "العمل ملكك", text: "الشفرة المصدرية والوثائق والبيانات في حساباتك، ويمكنك المواصلة من دوننا.", visual: principleShots[3] },
      { title: "الأمن منذ البداية", text: "قواعد الوصول والسجلات والمراجعة جزء من الإصدار الأول.", visual: principleShots[4] },
      { title: "إجابات صريحة", text: "إن لم نكن المورّد المناسب، فالأفضل أن نقول ذلك في الاجتماع الأول.", visual: principleShots[5] },
    ],
  },
  team: {
    title: "ثلاث دول، وفريق واحد",
    text: "مقرنا الرئيسي في ميسيساغا، ولنا مكاتب في الرياض وكالغاري وأهميك هاربر، ومركز تنفيذ في دلهي الكبرى.",
    note: "خمسة مكاتب، وثلاث دول، وفريق واحد.",
    button: "تعرّف على مكاتبنا",
  },
  links: [
    { title: "انضم إلينا", text: "نوظف مهندسين ومحللين ومستشارين يستمتعون بحل المشكلات العملية.", href: "/careers", photo: { src: media.coffee.src, focus: "50% 24%" } },
    { title: "جرّب عروضنا", text: "أمثلة تعمل أمامك: البحث في المعرفة، واعتماد الفواتير، وغيرهما.", href: "/lab", photo: { src: media.developer.src, focus: "50% 30%" } },
  ],
  enquire: "ابدأ بمحادثة",
};
