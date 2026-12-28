import type { Shot } from "@/components/mock/shot-types";
import { media } from "@/content/media";

/** Small mockups for the pages about the company. Names and figures in them are invented samples. "\u200E" keeps a minus sign on the left of its number. */

/** The six rules on the About page, in order. */
export const principleShots: Shot[] = [
  { k: "face", bg: "sand", src: media.advisor.src, focus: "22% 20%", t: "مسؤول مشروعك", s: "من أول اجتماع إلى التسليم", b: "من اختيارك" },
  { k: "duo", bg: "sage", t: "زمن إنجاز المعاملة", a: ["12 دقيقة", "قبل أن نبدأ"], b: ["5 دقائق", "بعد المشروع التجريبي"], r: [["من يقيسه", "فريقك"]] },
  { k: "ask", bg: "desk", i: "alert", t: "حساب بنكي جديد", s: "لا يعتمده إلا موظف", yes: "اتصل بالمورّد", no: "رفض" },
  { k: "todo", bg: "lilac", t: "باسمك أنت", r: [["الشفرة المصدرية", true], ["البيانات", true], ["المستندات", true], ["كل الحسابات", true]] },
  { k: "seal", bg: "mist", i: "lock", say: "قبل أول تسجيل دخول", t: "قواعد وسجلات ومراجعات", s: "ضمن الإصدار الأول" },
  { k: "chat", bg: "clay", q: "هل نبني نموذجًا خاصًا بنا؟", a: "ليس لهذا الغرض. قاعدة بسيطة تكفي، وتكلفتها أقل.", by: "user" },
];

/** Safeguards on the Credentials page, in order. */
export const safeguardShots: Shot[] = [
  { k: "todo", bg: "mist", t: "الإصدار 14", r: [["راجعه شخصان", true], ["لا أسرار في الشفرة", true], ["اختُبر على بيانات توضيحية", true], ["موافقتك", false]], tag: ["user", "بانتظارك"] },
  { k: "papers", bg: "sand", d: [["badge", "ملحق الملكية", "وُقّع في اليوم الأول"], ["code", "الشفرة والنماذج", ""], ["database", "بياناتك", ""]], r: [["ملكك", "38 من 38"], ["النسخ التي لدينا", "تُحذف خلال 30 يومًا"]] },
  { k: "ask", bg: "hall", i: "users", t: "متعاقد من الباطن جديد", s: "ترجمة، من عُمان. لا يبدأ العمل دون موافقتك.", yes: "موافقة", no: "رفض" },
  { k: "track", bg: "sage", t: "قبل اليوم الأول", s: "محلل", r: [["أرسلنا إليك سيرته الذاتية", "2 يونيو", "done"], ["وافقت عليه", "3 يونيو", "done"], ["التحقق من الخلفية", "جارٍ", "now"], ["فتح الصلاحيات", "بيئة الاختبار فقط", "next"]] },
  { k: "seal", bg: "pine", i: "key", say: "25 دقيقة، ثم يُغلق", t: "النظام الفعلي، لشخص واحد", s: "السبب: الطلب 88" },
  { k: "nest", bg: "haze", r: [["building", "العمل", "السعودية والهند"], ["database", "البيانات", "داخل المملكة فقط"], ["lock", "الوصول من الخارج", "مغلق"]] },
];

/** Selected engagements on the Work page, in order. Example screens, not the clients' own data. */
export const workShots: Shot[] = [
  { k: "trend", bg: "shop", t: "مثال: المعاطف، 8 أسابيع مقبلة", n: "840", d: "أسبوعيًا", a: [30, 38, 34, 47, 52], b: [52, 58, 54], x: ["الآن", "الأسبوع 4", "الأسبوع 8"] },
  { k: "chat", bg: "warehouse", q: "أين شحنتي؟", a: "غادرت الدمام الساعة 07:40، ومن المتوقع أن تصلك قبل الظهر.", src: "مثال، سجل شركة النقل" },
  { k: "track", bg: "bank", t: "مثال: عميل واحد", s: "ثلاثة أيام", r: [["سأل في التطبيق", "الأحد", "done"], ["اتصل بالفرع", "الموظف على علم بطلبه", "done"], ["وقّع إلكترونيًا", "الثلاثاء", "now"]] },
];

/** What matters most to each sector, on the Industries page. */
export const sectorShot: Shot = { k: "race", bg: "ink", t: "أول ما يسأل عنه كل قطاع", r: [["المالي", 92, "هل يمكن تدقيقه؟"], ["الصحي", 80, "من يطّلع عليه؟"], ["الصناعي", 66, "ماذا لو توقف؟"], ["التجزئة", 54, "هل هو سريع؟"]] };

/** The three demos in the Innovation Lab. */
export const demoShots: Shot[] = [
  { k: "chat", bg: "dawn", q: "كيف تُحدد زيادة الراتب؟", a: "تُجرى المراجعات في أبريل. ويمكنك التوصية بزيادة لا تتجاوز أربعة في المئة.", src: "دليل المديرين، 6.2" },
  { k: "ask", bg: "sage", i: "alert", t: "حساب بنكي جديد", s: "شركة الواحة للتقنية", n: "10,300 ر.س", yes: "اتصل بالمورّد", no: "رفض" },
  { k: "duo", bg: "clay", t: "عملية واحدة، كل شهر", a: ["60,000 ر.س", "اليوم"], b: ["32,750 ر.س", "بعد الأتمتة"] },
];

/** The parts of a full case study, in the order of CASE_STUDY_EVIDENCE. One invented example. */
export const caseShots: Shot[] = [
  { k: "duo", bg: "clay", t: "رفوف فارغة في 14 فرعًا", a: ["227", "أيام نفاد الصنف"], b: ["95", "المستهدف"], r: [["خارج النطاق", "التسعير"]] },
  { k: "track", bg: "sky", t: "من 3 مارس إلى 23 مايو", s: "12 أسبوعًا", r: [["القياس", "أسبوعان", "done"], ["البناء", "7 أسابيع", "done"], ["التشغيل المتوازي", "3 أسابيع", "now"]] },
  { k: "nest", bg: "haze", r: [["store", "نقاط البيع", "كل عملية بيع"], ["brain", "التوقّع", "كل ليلة"], ["user", "موافقة مسؤول الشراء", "كل صباح"]] },
  { k: "bill", bg: "sage", t: "قبل أن نبدأ", n: "227 يومًا", s: "من نفاد الأصناف في 12 أسبوعًا", r: [["من أحصاها", "العميل"], ["المصدر", "سجلات نقاط البيع"]] },
  { k: "bars", bg: "lilac", t: "أيام نفاد الصنف", n: "95", d: "\u200E-58%", r: [["قبل", 96], ["الأسبوع 4", 74], ["الأسبوع 8", 52], ["الأسبوع 12", 40]], hi: 3 },
  { k: "ask", bg: "sand", i: "phone", t: "مدير المشتريات", s: "وافق على تلقي اتصالك", yes: "رتّب مكالمة", no: "راسله أولًا" },
];
