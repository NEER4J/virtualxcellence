import type { Location } from "../company";
import type { OfficeText } from "../en/company";

export const company = {
  name: "Virtual Xcellence",
  summary: "فيرتشوال إكسلنس (Virtual Xcellence) شركة تقنية واستشارات مقرها الرئيسي في ميسيساغا بكندا، ولها مكتب في الرياض وفريق تنفيذ في الهند. نطور البرمجيات، وندمج الذكاء الاصطناعي في الأنظمة القائمة، ونؤمّنها، ونقدم المشورة لمن يديرونها.",
  foundedIn: "الهند",
  /** Used in sentences: "مقرها الرئيسي في ميسيساغا". */
  headquarters: "ميسيساغا، أونتاريو، كندا",
};

/** Canadian and Indian street addresses stay in Latin letters, because post there needs them. */
export const offices: Record<Location["id"], OfficeText> = {
  mississauga: { country: "كندا", city: "ميسيساغا، أونتاريو", role: "المقر الرئيسي", address: ["5160 Explorer Dr, Unit 30", "Mississauga, ON L4W 4T7"] },
  calgary: { country: "كندا", city: "كالغاري، ألبرتا", role: "مكتب", address: ["5120 47 St NE, Unit 119", "Calgary, AB T3J 4K3"] },
  "ahmic-harbour": { country: "كندا", city: "أهميك هاربر، أونتاريو", role: "مكتب", address: ["81 Ahmic Street", "Ahmic Harbour, ON P0A 1P0"] },
  delhi: { country: "الهند", city: "دلهي الكبرى", role: "مركز التنفيذ", address: ["332, 3rd Floor, Angel Corporate Plaza", "Angel Mega Mall, Kaushambi, Delhi NCR 201010"] },
  riyadh: { country: "المملكة العربية السعودية", city: "الرياض", role: "مكتب", address: ["شارع صلاح الدين، حي الملز", "ص.ب 22680، الرياض 11312"] },
};

/** Names of organizations in Arabic. Those left out are normally written in Latin letters. */
export const clientNames: Record<string, string> = {
  "SABB": "ساب",
  "Samba": "سامبا",
  "Abdul Latif Jameel Motors": "عبداللطيف جميل للسيارات",
  "Petromin": "بترومين",
  "Renault": "رينو",
  "Al Romansiah": "الرومانسية",
  "Shoemart": "شومارت",
  "Thales": "تاليس",
  "Bank Albilad": "بنك البلاد",
  "Jarir Bookstore": "مكتبة جرير",
  "Saudi Paper Group": "المجموعة السعودية للورق",
  "Defence sector": "قطاع الدفاع",
};

/** Same milestones on every page, with one consistent founding story. */
export const history = [
  { period: "2004", text: "تأسست الشركة في الهند لتطوير البرمجيات للمنشآت الصغيرة والمتوسطة." },
  { period: "2009", text: "توسعت إلى كندا، حيث مقرها الرئيسي اليوم." },
  { period: "2013", text: "توسعت إلى الولايات المتحدة." },
  { period: "2016", text: "أضافت الاستشارات وخدمات المدير التقني والمدير المالي بدوام جزئي." },
  { period: "2019", text: "وسّعت أعمالها إلى الذكاء الاصطناعي والأتمتة والسحابة." },
  { period: "2022", text: "بدأت تنفيذ برامج تحوّل أكبر مع عملاء من المؤسسات الكبرى." },
  { period: "2025", text: "توسعت إلى المملكة العربية السعودية، وافتتحت مكتبًا في الرياض." },
];
