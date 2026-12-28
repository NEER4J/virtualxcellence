import type { HeroSpec } from "../../landing/types";
import { media } from "../../media";

export const careers = {
  crumb: "الوظائف",
  hero: {
    look: "cover", back: { src: media.coffee.src, focus: "50% 24%" },
    title: "حُلّ مشكلات عملية مع زملاء أكفاء",
    lead: "نوظف مهندسين ومحللين ومستشارين يحبون أن يروا عملهم قيد الاستخدام.",
    cards: [
      { tone: "white", label: "عمل يصل إلى المستخدمين", say: "تُطلق شفرتك على مراحل| يختبرها المستخدمون." },
      { tone: "dark", label: "مسؤول واحد لكل مشروع", say: "تعرف دائمًا| من يتخذ القرار." },
      { tone: "glass", label: "أين نعمل", say: "الرياض وميسيساغا وكالغاري| وأهميك هاربر ودلهي الكبرى.", href: "/about/locations" },
      { tone: "soft", label: "لم تجد ما يناسبك؟", say: "عرّفنا بنفسك| على أي حال.", href: "#open-roles" },
    ],
  } as HeroSpec,
  seeRoles: "عرض الوظائف المتاحة",
  roles: {
    title: "الوظائف المتاحة",
    none: { title: "لا توجد وظائف متاحة حاليًا", text: "يمكنك مع ذلك أن تعرّفنا بنفسك. أرسل سيرتك الذاتية، وأخبرنا بما تود العمل عليه." },
    failed: { title: "تعذّر تحميل الوظائف المتاحة", text: "حاول مرة أخرى بعد دقائق، أو راسلنا لتسأل عن الوظائف المتاحة." },
    email: "راسلنا",
    /** Subject of the email someone starts from this page. */
    subject: "الوظائف",
  },
  work: "ما قد تعمل عليه",
  team: {
    title: "كيف نعمل",
    text: "مسؤول واحد عن كل مشروع، وأرقام بداية نسجلها قبل العمل، وأمن منذ الإصدار الأول، وإجابات صريحة، حتى فيما بيننا.",
    note: "تعرف دائمًا من يتخذ القرار.",
    button: "المزيد عنا",
    photos: [{ src: media.workshop.src, focus: "78% 50%" }, { src: media.developer.src, focus: "62% 30%" }, { src: media.pair.src, focus: "58% 46%" }],
  },
  footer: { heading: "لا تبحث عن وظيفة؟", text: "إن كان لديك مشروع، فأخبرنا بما تريد إصلاحه، ونوضح لك هل يمكننا المساعدة." },
};
