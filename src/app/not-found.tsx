import FooterSection from "@/components/Home/FooterSection";
import { LandingHero } from "@/components/landing/sections";
import { Button } from "@/components/site/ui";
import type { HeroSpec } from "@/content/landing/types";
import { clips } from "@/content/media";

const hero: HeroSpec = {
  look: "sky", back: { ...clips.clouds },
  title: "We couldn't find that page",
  lead: "It may have moved when we reorganized the site. One of these might be what you were looking for.",
  cards: [
    { tone: "white", label: "Solutions", say: "Four areas of work,| each with a clear first step.", href: "/solutions" },
    { tone: "dark", label: "Our work", say: "Engagements, references| and demos.", href: "/work" },
    { tone: "white", label: "Innovation Lab", say: "Working demos| you can try now.", href: "/lab" },
    { tone: "dark", label: "Contact", say: "Tell us| what you were looking for.", href: "/contact" },
  ],
};

export default function NotFound() {
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={hero}>
          <Button href="/">Go to the home page</Button>
          <Button href="/sitemap" variant="glass">See every page</Button>
        </LandingHero>
      </main>
      <FooterSection cta={false} />
    </div>
  );
}
