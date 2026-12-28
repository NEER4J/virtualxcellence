import type { HeroSpec } from "../../landing/types";
import { clips } from "../../media";

export const notFoundPage = {
  hero: {
    look: "sky", back: { ...clips.clouds },
    title: "لم نجد هذه الصفحة",
    lead: "ربما نُقلت حين أعدنا ترتيب الموقع. قد تجد ما تبحث عنه في إحدى هذه الصفحات.",
    cards: [
      { tone: "white", label: "الحلول", say: "أربعة مجالات عمل،| ولكل منها خطوة أولى واضحة.", href: "/solutions" },
      { tone: "dark", label: "أعمالنا", say: "مشاريع وعملاء مرجعيون| وعروض حية.", href: "/work" },
      { tone: "white", label: "مختبر الابتكار", say: "عروض حية| تجربها الآن.", href: "/lab" },
      { tone: "dark", label: "تواصل معنا", say: "أخبرنا| بما كنت تبحث عنه.", href: "/contact" },
    ],
  } as HeroSpec,
  home: "انتقل إلى الصفحة الرئيسية",
  all: "عرض كل الصفحات",
};
