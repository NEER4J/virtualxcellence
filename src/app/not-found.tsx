import FooterSection from "@/components/Home/FooterSection";
import { Button, PageHero } from "@/components/site/ui";

export default function NotFound() {
  return (
    <div className="body-wrapper">
      <main>
        <PageHero title="We couldn't find that page" lead="It may have moved when we reorganized the site.">
          <Button href="/">Go to the home page</Button>
          <Button href="/sitemap" variant="secondary">See every page</Button>
        </PageHero>
      </main>
      <FooterSection />
    </div>
  );
}
