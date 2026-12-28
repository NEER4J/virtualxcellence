import { companyBoxes, withPhotos } from "@/content/landing/plans";
import FooterSection from "@/components/Home/FooterSection";
import { LandingHero } from "@/components/landing/sections";
import { Button } from "@/components/site/ui";
import { content } from "@/i18n/server";

/** The layout around it has set the version. */
export default function NotFound() {
  const t = content().pages.notFound;
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={withPhotos(t.hero, companyBoxes.notFound)}>
          <Button href="/">{t.home}</Button>
          <Button href="/sitemap" variant="glass">{t.all}</Button>
        </LandingHero>
      </main>
      <FooterSection cta={false} />
    </div>
  );
}
