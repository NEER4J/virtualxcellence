import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
import { Button, PageHero, Section } from "@/components/site/ui";
import { media } from "@/content/media";

export default function NotFound() {
  return (
    <div className="body-wrapper">
      <main>
        <PageHero title="We couldn't find that page" lead="It may have moved when we reorganized the site. One of these might be what you were looking for.">
          <Button href="/">Go to the home page</Button>
          <Button href="/sitemap" variant="soft">See every page</Button>
        </PageHero>
        <Section>
          <PhotoLinks
            items={[
              { title: "Solutions", text: "Four areas of work, each with a clear first step.", href: "/solutions", photo: { src: media.hero.src, focus: "72% 60%" } },
              { title: "Our work", text: "Selected engagements, references and demos.", href: "/work", photo: { src: media.logistics.src, focus: "34% 30%" } },
              { title: "Contact", text: "Tell us what you were looking for.", href: "/contact", photo: { src: media.support.src, focus: "44% 40%" } },
            ]}
          />
        </Section>
      </main>
      <FooterSection />
    </div>
  );
}
