import type { Engagement } from "../en/work";

/** Engagements and case studies. The rules for filling in `caseStudy` are in ../en/work.ts. */
export const engagements: Engagement[] = [
  {
    slug: "retail-demand-forecasting",
    sector: "التجزئة",
    client: "سلسلة متاجر تجزئة",
    title: "توقّع الطلب بالذكاء الاصطناعي",
    summary: "نماذج تقدّر الطلب على المنتجات، لتنطلق قرارات الشراء والمخزون من البيانات.",
    reported: { value: "35%", label: "وفر في التكاليف (حسب بياناتنا)" },
    industryHref: "/industries/retail",
  },
  {
    slug: "logistics-conversational-ai",
    sector: "الخدمات اللوجستية",
    client: "شركة خدمات لوجستية",
    title: "مساعد رقمي لاستفسارات العملاء",
    summary: "مساعد رقمي يجيب عن أسئلة العملاء المعتادة، ويحيل ما عداها إلى الموظفين.",
    reported: { value: "65%", label: "تحسن في سرعة الاستجابة (حسب بياناتنا)" },
    industryHref: "/industries",
  },
  {
    slug: "finance-omnichannel",
    sector: "الخدمات المالية",
    client: "مؤسسة مالية",
    title: "تجربة عملاء موحدة عبر جميع القنوات",
    summary: "صورة واحدة للعميل في كل القنوات، فتنتقل المحادثة من قناة إلى أخرى دون أن تبدأ من جديد.",
    industryHref: "/industries/finance",
  },
];

export const CASE_STUDY_EVIDENCE = [
  "التحدي الذي واجه العميل ونطاق التنفيذ",
  "تواريخ المشروع ومدته",
  "البنية التقنية",
  "أرقام البداية وطريقة القياس",
  "النتائج المقيسة",
  "عميل مرجعي وافق على التواصل معه",
];
