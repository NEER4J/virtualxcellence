import FooterSection from "@/components/Home/FooterSection";
import { Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import { Collage, StripSteps, TrackSteps } from "@/components/landing/showcase";
import { Button, ContentNeeded, DefinitionGrid, Flow, LogoGrid, Section, TextLink } from "@/components/site/ui";
import type { HeroSpec } from "@/content/landing/types";
import { clients, gcc } from "@/content/company";
import { media } from "@/content/media";
import { contactHref } from "@/content/topics";
import PageSchema from "@/components/SEO/PageSchema";
import RelatedReading from "@/components/site/RelatedReading";

const heroEn: HeroSpec = {
  look: "cover", back: { src: media.riyadhNight.src, focus: "50% 40%" },
  title: "Technology delivery for Saudi Arabia and the GCC",
  lead: "AI, software and security work planned around local data rules, Arabic users and in-Kingdom operations from the first meeting.",
  cards: [
    { tone: "white", label: "Arabic and English, one assistant", visual: { k: "chat", m: ["?متى ينتهي تصريحي؟", "ينتهي في 14 مارس. هل أبدأ التجديد؟"] } },
    { tone: "dark", label: "Data sovereignty", say: "Hosted in the Kingdom| or on your own premises." },
    { tone: "glass", label: "NCA and PDPL", visual: { k: "rows", r: [["Control owner", "", "Named"], ["Evidence", "", "Agreed"], ["Outside access", "", "!Your approval"]] } },
    { tone: "soft", label: "Accountability", say: "One named lead| for your account." },
  ],
};

const heroAr: HeroSpec = {
  look: "cover", back: { src: media.riyadhNight.src, focus: "50% 40%" },
  title: "حلول تقنية للمملكة العربية السعودية ودول الخليج",
  lead: "نخطط لأعمال الذكاء الاصطناعي والبرمجيات والأمن السيبراني منذ الاجتماع الأول وفق أنظمة البيانات المحلية واحتياجات المستخدم العربي ومتطلبات التشغيل داخل المملكة.",
  cards: [
    { tone: "white", label: "مساعد واحد بالعربية والإنجليزية", visual: { k: "chat", m: ["?متى ينتهي تصريحي؟", "ينتهي في 14 مارس. هل أبدأ التجديد؟"] } },
    { tone: "dark", label: "سيادة البيانات", say: "استضافة داخل المملكة| أو في مقرك." },
    { tone: "glass", label: "الضوابط الوطنية", say: "نوثق كل التزام،| والمسؤول عنه." },
    { tone: "soft", label: "المسؤولية", say: "مسؤول واحد محدد بالاسم| عن حسابك." },
  ],
};

const regional = clients.filter((c) => c.region === "gcc");

export const GccPage = () => (
  <div className="body-wrapper">
    <main>
      <LandingHero hero={heroEn} trail={[{ label: "Saudi Arabia & GCC", href: "/saudi-arabia-gcc" }]}>
        <EnquireButton>Discuss a project in the region</EnquireButton>
        <a className="vx-btn vx-btn--glass" href="/ar/saudi-arabia-gcc" lang="ar" hrefLang="ar">اقرأ بالعربية</a>
      </LandingHero>

      <Section title="Regional organizations we've worked with" intro={<><TextLink href={contactHref("references")}>Ask for a regional reference</TextLink>, including what we did, when, and whether it was direct or through a partner.</>}>
        <div className="vx-logos--regional"><LogoGrid items={regional} /></div>
      </Section>

      <Section tone="tint" title="What we settle with you before work starts" intro="Requirements differ by sector and by the data involved. We agree each of these in writing, including anything we can't meet.">
        <DefinitionGrid
          columns={4}
          items={[
            { title: "Local presence", text: gcc.office ? `Our office in ${gcc.office.city}, and which entity signs the contract.` : "Which entity signs the contract, and whether the work needs a Saudi-registered delivery partner." },
            { title: "Local leadership", text: gcc.regionalLead ? `${gcc.regionalLead.name}, ${gcc.regionalLead.title}, is accountable for delivery.` : "One named lead for your account, and how often they're on site." },
            { title: "Data sovereignty", text: "Hosting inside the Kingdom or on your own premises, and who may connect from outside." },
            { title: "NCA and PDPL", text: "Which controls and obligations apply, who is responsible for each, and the evidence you'll receive." },
            { title: "Local skills", text: "Knowledge transfer, training and local staffing targets as part of the scope." },
            { title: "Arabic", text: "Arabic interfaces, right-to-left layouts, Arabic documents and bilingual reporting." },
            { title: "Support", text: gcc.supportHours || "Support hours based on the Saudi working week, response times and escalation contacts." },
            { title: "References", text: "Relevant regional references you can speak to." },
          ]}
        />
      </Section>

      <Section title="AI that stays inside the Kingdom" intro="A private deployment keeps documents, models and logs in an environment you control.">
        <Flow
          boundary="In-Kingdom hosting or your own data centre"
          stages={[
            { title: "Your documents", items: ["Arabic and English", "Existing permissions kept"] },
            { title: "Search and retrieval", items: ["Filtered by user role", "Current versions only"] },
            { title: "Privately hosted model", items: ["No external API calls", "Fixed, tested version"] },
            { title: "Your staff", items: ["Answer with its source", "Approve before action"], human: true },
          ]}
          foundation={["Security logging", "Access reviews", "Arabic evaluation set"]}
          caption="Reference architecture. The final design depends on your data classification and hosting choice."
        />
      </Section>

      <StripSteps
        plain
        title="Where this supports Vision 2030 goals"
        items={[
          { title: "Public services", text: "Digital public services that are available in Arabic and easy to use." },
          { title: "Local teams", text: "Local teams who can run and extend the system after handover." },
          { title: "Industry", text: "Industrial operations with less unplanned downtime." },
          { title: "Paperless records", text: "Paper-based processes moved to auditable digital ones." },
        ]}
        photos={[{ src: media.gulfLead.src, focus: "60% 24%" }, { src: media.workshop.src, focus: "78% 50%" }, { src: media.factory.src, focus: "40% 34%" }, { src: media.paperwork.src, focus: "64% 36%" }]}
      />

      <TrackSteps
        title="How we keep it measurable"
        items={[
          { title: "Agree the outcome", text: "Each project is tied to an outcome you already report on." },
          { title: "Record the start", text: "Starting figures are recorded before work begins." },
          { title: "Report both ways", text: "Progress is reported in Arabic and English." },
        ]}
      />

      <Collage flip photos={[{ src: media.server.src, focus: "76% 30%" }, { src: media.riyadh.src, focus: "50% 40%" }, { src: media.datacentre.src, focus: "70% 50%" }]} note="Start with a pilot that uses non-sensitive data.">
        <h2>Government, defence and critical systems</h2>
        <p>We don&apos;t expect to start with a critical system. A contained, non-sensitive pilot lets you check our people, security practice and delivery first.</p>
        <Button href="/about/credentials" variant="soft">What to agree first</Button>
      </Collage>

      <ContentNeeded title="Saudi & GCC facts" items={["Riyadh presence shown on LinkedIn: address, registered entity or authorized partner", "Named country manager or regional director", "In-country support hours and SLAs", "At least one named Saudi case study", "Native Arabic review of /ar/saudi-arabia-gcc before launch"]} />
      <RelatedReading path="/saudi-arabia-gcc" title="Rules to know before you sign" />
      <Enquire title="Planning a project in the region?" topic="gcc" back={{ src: media.riyadhNight.src, focus: "50% 50%" }} />
    </main>
    <PageSchema path="/saudi-arabia-gcc" />
    <FooterSection cta={false} />
  </div>
);

export const GccPageArabic = () => (
  <div className="body-wrapper" lang="ar" dir="rtl">
    <main>
      <LandingHero hero={heroAr} note="الشاشات تعرض بيانات توضيحية" trail={[{ label: "السعودية والخليج", href: "/ar/saudi-arabia-gcc" }]} home="الرئيسية">
        <Button href={contactHref("gcc")}>ناقش مشروعك معنا</Button>
        <a className="vx-btn vx-btn--glass" href="/saudi-arabia-gcc" lang="en" hrefLang="en">Read in English</a>
      </LandingHero>
      <StripSteps
        plain
        title="مجالات عملنا"
        items={[
          { title: "الذكاء الاصطناعي والأتمتة الذكية", text: "مساعدون رقميون وتوقعات متصلة ببياناتك، وبموافقة موظفيك." },
          { title: "الهندسة الرقمية والحوسبة السحابية", text: "تحديث التطبيقات وتطوير البرمجيات والبنية السحابية." },
          { title: "الأمن السيبراني واستمرارية الأعمال", text: "تقييم المخاطر والضوابط وخطط الاستجابة والتعافي." },
          { title: "الاستشارات التقنية والخدمات المُدارة", text: "قيادة تقنية ومالية بدوام جزئي، واستشارات، وتشغيل مستمر." },
        ]}
        photos={[{ src: media.support.src, focus: "46% 36%" }, { src: media.hero.src, focus: "72% 60%" }, { src: media.server.src, focus: "76% 30%" }, { src: media.meeting.src, focus: "82% 40%" }]}
      />
      <Section flush title="جهات عملنا معها في المنطقة"><div className="vx-logos--regional"><LogoGrid items={regional} /></div></Section>
      <Section tone="tint" title="ما نتفق عليه معك قبل بدء العمل" intro="تختلف المتطلبات حسب القطاع ونوع البيانات، لذلك نوثق كل بند كتابيًا، بما في ذلك ما لا نستطيع تلبيته.">
        <DefinitionGrid
          columns={4}
          items={[
            { title: "الوجود المحلي", text: "الجهة التي توقع العقد، وهل يتطلب العمل شريك تنفيذ مسجلًا في المملكة." },
            { title: "القيادة المحلية", text: "مسؤول واحد محدد بالاسم عن حسابك، ومواعيد وجوده في الموقع." },
            { title: "سيادة البيانات", text: "الاستضافة داخل المملكة أو في مقرك، ومن يحق له الاتصال من الخارج." },
            { title: "ضوابط الهيئة الوطنية للأمن السيبراني ونظام حماية البيانات الشخصية", text: "الضوابط والالتزامات المنطبقة، والمسؤول عن كل منها، والأدلة التي ستتسلمها." },
            { title: "الكفاءات المحلية", text: "نقل المعرفة والتدريب ومستهدفات التوظيف المحلي ضمن نطاق العمل." },
            { title: "اللغة العربية", text: "واجهات عربية من اليمين إلى اليسار، ومستندات عربية، وتقارير باللغتين." },
            { title: "الدعم", text: "ساعات دعم تناسب أسبوع العمل في المملكة، وأوقات الاستجابة، وجهات التصعيد." },
            { title: "المراجع", text: "عملاء في المنطقة يمكنك التواصل معهم." },
          ]}
        />
      </Section>
      <Section title="ذكاء اصطناعي يبقى داخل المملكة">
        <Flow
          boundary="استضافة داخل المملكة أو في مركز بياناتك"
          stages={[
            { title: "مستنداتك", items: ["بالعربية والإنجليزية", "مع الحفاظ على الصلاحيات الحالية"] },
            { title: "البحث والاسترجاع", items: ["حسب دور المستخدم", "أحدث الإصدارات فقط"] },
            { title: "نموذج مستضاف بشكل خاص", items: ["دون اتصال بخدمات خارجية", "إصدار ثابت ومختبر"] },
            { title: "موظفوك", items: ["إجابة مع مصدرها", "الموافقة قبل التنفيذ"], human: true },
          ]}
          foundation={["سجلات أمنية", "مراجعة الصلاحيات", "اختبارات باللغة العربية"]}
          caption="مخطط مرجعي. يعتمد التصميم النهائي على تصنيف بياناتك وخيار الاستضافة."
        />
      </Section>
      <Collage photos={[{ src: media.gulfLead.src, focus: "60% 24%" }, { src: media.riyadh.src, focus: "50% 40%" }, { src: media.datacentre.src, focus: "70% 50%" }]}>
        <h2>ابدأ بمشروع تجريبي صغير</h2>
        <p>مشروع محدود لا يستخدم بيانات حساسة يتيح لك تقييم فريقنا وممارساتنا الأمنية وأسلوب التنفيذ أولًا.</p>
        <Button href={contactHref("gcc")}>ناقش مشروعك معنا</Button>
      </Collage>
    </main>
    <PageSchema path="/ar/saudi-arabia-gcc" language="ar" />
    <div dir="ltr" lang="en"><FooterSection buttonLink={contactHref("gcc")} ctaHeading="Planning a project in the region?" /></div>
  </div>
);
