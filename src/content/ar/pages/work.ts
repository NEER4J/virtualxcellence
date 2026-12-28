import type { HeroSpec } from "../../landing/types";
import { clips } from "../../media";

export const work = {
  crumb: "أعمالنا",
  /** {retail} and {finance} are project titles, the figures and results come with the projects. All from work.ts. */
  hero: {
    look: "cover", back: { ...clips.warehouse, focus: "50% 24%" },
    title: "أعمال يمكنك أن تسألنا عنها",
    lead: "مشاريع مختارة، وجهات عملنا معها، وعروض تجربها بنفسك.",
    cards: [
      { tone: "white", label: "{retail}: {retailResult}", big: "{retailFigure}", href: "#case-studies" },
      { tone: "dark", label: "مساعد رقمي للعملاء: {logisticsResult}", big: "{logisticsFigure}", href: "#case-studies" },
      { tone: "glass", label: "{finance}", say: "صورة واحدة للعميل،| في كل القنوات.", href: "#case-studies" },
      { tone: "soft", label: "العملاء المرجعيون", say: "تحدث إلى عميل| سبق أن عمل معنا.", href: "#enquire" },
    ],
  } as HeroSpec,
  button: "اطلب عميلًا مرجعيًا",
  selected: { title: "مشاريع مختارة", intro: "النتائج المشار إليها بعبارة «حسب بياناتنا» مأخوذة من سجلات مشاريعنا، ولم تتحقق منها جهة مستقلة. وصور الشاشات أمثلة توضيحية." },
  /** {title} and {client} come from work.ts. */
  project: "{title} لدى {client}",
  read: "اقرأ دراسة الحالة",
  references: { title: "جهات عملنا معها", intro: "يعني الشعار أننا عملنا مع هذه الجهة، مباشرة أو عبر شريك، ولا يعني أنها تزكّينا. [كيف نصف علاقتنا بالعملاء](/about/credentials)" },
  evidence: {
    title: "ما ينبغي أن تتضمنه دراسة الحالة الكاملة",
    intro: "لا ننشر دراسة حالة مفصلة إلا بموافقة العميل وبعد توثيق كل هذه العناصر.",
    note: "تعرض الصور مثالًا غير حقيقي.",
  },
  demos: { title: "جرّب بنفسك", button: "افتح مختبر الابتكار" },
  enquire: { title: "هل تريد التحدث إلى أحد عملائنا؟", text: "أخبرنا بقطاعك وبما تريد التحقق منه." },
};
