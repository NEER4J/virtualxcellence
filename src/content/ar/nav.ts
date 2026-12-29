import type { NavItem } from "../en/nav";
import { media } from "../media";
import { solutions } from "./solutions";

export const nav: NavItem[] = [
  {
    title: "الحلول",
    href: "/solutions",
    intro: "أربعة مجالات عمل، ولكل منها خطوة أولى واضحة.",
    allLabel: "كل الحلول",
    feature: { image: media.server.src, text: "جرّب عروض الذكاء الاصطناعي في مختبر الابتكار", href: "/lab" },
    children: solutions.map((s) => ({ title: s.title, href: `/solutions/${s.slug}`, text: s.summary })),
  },
  {
    title: "القطاعات",
    href: "/industries",
    intro: "القطاعات التي نعمل فيها أكثر من غيرها.",
    allLabel: "كل القطاعات",
    feature: { image: media.payment.src, text: "كيف تقلل إنذارات الاحتيال الكاذبة", href: "/insights/reduce-false-positives-fraud-detection" },
    children: [
      { title: "القطاع المالي", href: "/industries/finance", text: "الخدمات المصرفية والمدفوعات ومكافحة الاحتيال" },
      { title: "التجزئة والتجارة الإلكترونية", href: "/industries/retail", text: "منصات البيع والمخزون وتوقّع الطلب" },
      { title: "الصناعة والتصنيع", href: "/industries/manufacturing", text: "الصيانة والجودة وسلاسل الإمداد" },
      { title: "القطاع الحكومي", href: "/industries/government", text: "الخدمات الرقمية ومعالجة المستندات" },
      { title: "الرعاية الصحية", href: "/industries/healthcare", text: "أنظمة المرضى وحماية بياناتهم" },
      { title: "التعليم", href: "/industries/education", text: "منصات التعلم والأنظمة الإدارية" },
    ],
  },
  {
    title: "أعمالنا",
    href: "/work",
    intro: "مشاريع مختارة، وعملاء مرجعيون، وعروض حية.",
    allLabel: "كل أعمالنا",
    feature: { image: media.logistics.src, text: "استجابة أسرع للعملاء في الخدمات اللوجستية", href: "/work#case-studies" },
    children: [
      { title: "دراسات الحالة", href: "/work#case-studies", text: "مشاريع مختارة ونتائجها" },
      { title: "العملاء المرجعيون", href: "/work#references", text: "جهات عملنا معها" },
      { title: "مختبر الابتكار", href: "/lab", text: "عروض حية ومخططات مرجعية" },
    ],
  },
  {
    title: "الشركة",
    href: "/about",
    intro: "من نحن، وكيف تتحقق منا.",
    allLabel: "من نحن",
    feature: { image: media.meeting.src, text: "ما الذي تطلبه قبل ترسية العمل", href: "/about/credentials" },
    children: [
      { title: "القيادة", href: "/about/leadership", text: "المسؤولون عن تنفيذ العمل" },
      { title: "الاعتمادات والموثوقية", href: "/about/credentials", text: "الكيانات القانونية والضمانات والتحقق من المورّد" },
      { title: "مكاتبنا", href: "/about/locations", text: "في السعودية وكندا والهند" },
      { title: "الوظائف", href: "/careers", text: "انضم إلى فريقنا" },
    ],
  },
  { title: "مقالات", href: "/insights" },
  { title: "السعودية والخليج", href: "/saudi-arabia-gcc" },
];
