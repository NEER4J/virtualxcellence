import { media } from "../../media";

export const locations = {
  crumbs: { about: "من نحن", locations: "مكاتبنا" },
  hero: {
    title: "السعودية وكندا والهند، بفريق واحد",
    lead: "مقرنا الرئيسي في ميسيساغا ضمن منطقة تورونتو الكبرى، ولنا مكتب في الرياض ومركز تنفيذ في دلهي الكبرى.",
  },
  /** One card for each kind of office in a country. The text after "|" is quieter. */
  card: { say: "{city}،| {country}", several: "مكاتب" },
  /** Joins two names. Repeated for longer lists. */
  and: "{a} و{b}",
  visit: "رتّب زيارة",
  offices: "مكاتبنا",
  hours: {
    title: "يوم عملنا، جنبًا إلى جنب",
    intro: "بدأت الشركة في الهند عام {year} وتوسعت إلى كندا عام 2009، فتنتقل الأسئلة بين الفرق عبر المناطق الزمنية.",
    am: "{time} ص",
    pm: "{time} م",
    /** {cities} and {closed} are shown in white. */
    open: "حين تكون الساعة {time} في {city}، يكون الوقت نهارًا في {cities}.",
    shut: "حين تكون الساعة {time} في {city}، {closed}. اترك رسالة وسنرد عليك.",
    closed: "تكون مكاتبنا كلها خارج ساعات العمل",
    you: "موقعك",
    slider: "الوقت في {city}",
    note: "اسحب المؤشر على مدار اليوم. توضح الأشرطة الفترة من التاسعة صباحًا إلى الخامسة مساءً في كل مدينة للاسترشاد. أما ساعات الدعم فنتفق عليها في عقدك.",
  },
  links: [
    { title: "القيادة", text: "المسؤولون عن تنفيذ العمل.", href: "/about/leadership", photo: { src: media.meeting.src, focus: "82% 40%" } },
    { title: "الكيانات القانونية", text: "الشركات التي قد توقّع معها العقد، وما الذي تطلبه منا.", href: "/about/credentials", photo: { src: media.tower.src } },
  ],
  enquire: { title: "زرنا، أو ابدأ برسالة", text: "أخبرنا أي المكاتب أقرب إليك، وما الموعد الذي يناسبك." },
};
