import FooterSection from "@/components/Home/FooterSection";
import { Button, CheckList, ContentNeeded, DataTable, Flow, LogoGrid, PageHero, Section, TextLink } from "@/components/site/ui";
import { clients, gcc } from "@/content/company";
import { media } from "@/content/media";
import { contactHref } from "@/content/topics";

const regional = clients.filter((c) => c.region === "gcc");

export const GccPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero image={media.riyadh.src} title="Technology delivery for Saudi Arabia and the GCC" lead="AI, software and security work planned around local data rules, Arabic users and in-Kingdom operations from the first meeting.">
        <Button href={contactHref("gcc")}>Discuss a project in the region</Button>
        <a className="vx-btn vx-btn--secondary" href="/ar/saudi-arabia-gcc" lang="ar" hrefLang="ar">اقرأ بالعربية</a>
      </PageHero>

      <Section title="Regional organizations we've worked with">
        <LogoGrid items={regional} />
        <p className="vx-note"><TextLink href={contactHref("references")}>Ask for a regional reference</TextLink>, including what we did, when, and whether it was direct or through a partner.</p>
      </Section>

      <Section tone="tint" title="What we settle with you before work starts" intro="Requirements differ by sector and by the data involved. We agree each of these in writing, including anything we can't meet.">
        <DataTable
          head={["Requirement", "What we agree"]}
          rows={[
            ["Local presence", gcc.office ? `Our office in ${gcc.office.city}, and which entity signs the contract.` : "Which entity signs the contract, and whether the work needs a Saudi-registered delivery partner."],
            ["Local leadership", gcc.regionalLead ? `${gcc.regionalLead.name}, ${gcc.regionalLead.title}, is accountable for delivery.` : "One named lead for your account, and how often they're on site."],
            ["Data sovereignty", "Hosting inside the Kingdom or on your own premises, and who may connect from outside."],
            ["NCA and PDPL", "Which controls and obligations apply, who is responsible for each, and the evidence you'll receive."],
            ["Local skills", "Knowledge transfer, training and local staffing targets as part of the scope."],
            ["Arabic", "Arabic interfaces, right-to-left layouts, Arabic documents and bilingual reporting."],
            ["Support", gcc.supportHours || "Support hours based on the Saudi working week, response times and escalation contacts."],
            ["References", "Relevant regional references you can speak to."],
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

      <Section tone="tint" title="Where this supports Vision 2030 goals" intro="We tie each project to an outcome your organization already reports on.">
        <CheckList items={["Digital public services that are available in Arabic and easy to use", "Local teams who can run and extend the system after handover", "Industrial operations with less unplanned downtime", "Paper-based processes moved to auditable digital ones"]} />
      </Section>

      <Section title="Government, defence and critical systems" intro="We don't expect to start with a critical system. A contained, non-sensitive pilot lets you check our people, security practice and delivery first.">
        <TextLink href="/about/credentials">What to agree for sensitive environments</TextLink>
      </Section>

      <ContentNeeded title="Saudi & GCC facts" items={["Riyadh presence shown on LinkedIn: address, registered entity or authorized partner", "Named country manager or regional director", "In-country support hours and SLAs", "At least one named Saudi case study", "Native Arabic review of /ar/saudi-arabia-gcc before launch"]} />
    </main>
    <FooterSection buttonLink={contactHref("gcc")} ctaHeading="Planning a project in the region?" />
  </div>
);

export const GccPageArabic = () => (
  <div className="body-wrapper" lang="ar" dir="rtl">
    <main>
      <section className="vx vx-pagehero" style={{ backgroundImage: `url(${media.riyadh.src})` }}>
        <div className="container">
          <h1 style={{ letterSpacing: 0, lineHeight: 1.3, marginTop: 24 }}>حلول تقنية للمملكة العربية السعودية ودول الخليج</h1>
          <p className="vx-lead">نخطط لأعمال الذكاء الاصطناعي والبرمجيات والأمن السيبراني منذ الاجتماع الأول وفق أنظمة البيانات المحلية واحتياجات المستخدم العربي ومتطلبات التشغيل داخل المملكة.</p>
          <div className="vx-actions">
            <Button href={contactHref("gcc")}>ناقش مشروعك معنا</Button>
            <a className="vx-btn vx-btn--secondary" href="/saudi-arabia-gcc" lang="en" hrefLang="en">Read in English</a>
          </div>
        </div>
      </section>
      <Section title="مجالات عملنا">
        <CheckList items={["الذكاء الاصطناعي والأتمتة الذكية", "الهندسة الرقمية والحوسبة السحابية", "الأمن السيبراني واستمرارية الأعمال", "الاستشارات التقنية والخدمات المُدارة"]} />
      </Section>
      <Section tone="tint" title="جهات عملنا معها في المنطقة"><LogoGrid items={regional} /></Section>
      <Section title="ما نتفق عليه معك قبل بدء العمل" intro="تختلف المتطلبات حسب القطاع ونوع البيانات، لذلك نوثق كل بند كتابيًا، بما في ذلك ما لا نستطيع تلبيته.">
        <DataTable
          head={["المتطلب", "ما نتفق عليه"]}
          rows={[
            ["الوجود المحلي", "الجهة التي توقع العقد، وهل يتطلب العمل شريك تنفيذ مسجلًا في المملكة."],
            ["القيادة المحلية", "مسؤول واحد محدد بالاسم عن حسابك، ومواعيد وجوده في الموقع."],
            ["سيادة البيانات", "الاستضافة داخل المملكة أو في مقرك، ومن يحق له الاتصال من الخارج."],
            ["ضوابط الهيئة الوطنية للأمن السيبراني ونظام حماية البيانات الشخصية", "الضوابط والالتزامات المنطبقة، والمسؤول عن كل منها، والأدلة التي ستتسلمها."],
            ["الكفاءات المحلية", "نقل المعرفة والتدريب ومستهدفات التوظيف المحلي ضمن نطاق العمل."],
            ["اللغة العربية", "واجهات عربية من اليمين إلى اليسار، ومستندات عربية، وتقارير باللغتين."],
            ["الدعم", "ساعات دعم تناسب أسبوع العمل في المملكة، وأوقات الاستجابة، وجهات التصعيد."],
            ["المراجع", "عملاء في المنطقة يمكنك التواصل معهم."],
          ]}
        />
      </Section>
      <Section tone="tint" title="ذكاء اصطناعي يبقى داخل المملكة">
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
    </main>
    <div dir="ltr" lang="en"><FooterSection buttonLink={contactHref("gcc")} ctaHeading="Planning a project in the region?" /></div>
  </div>
);
