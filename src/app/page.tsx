import type { Metadata } from "next";
import HomePage from "@/components/homepage";
import { homeVersion } from "@/content/site";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/", "Enterprise Technology & Transformation", "We help organizations modernize critical systems, deploy enterprise AI and improve operations, with clear accountability for delivery. Headquartered in Canada.", [
    "enterprise AI", "AI automation", "software development", "cloud migration", "cybersecurity", "fractional CTO", "technology consulting Canada", "digital transformation Saudi Arabia",
  ]);

const Home = () => <HomePage version={homeVersion} />;

export default Home;
