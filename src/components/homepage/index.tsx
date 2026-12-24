import type { HomeVersion } from "@/content/site";
import FooterSection from "@/components/Home/FooterSection";
import HomeProduct from "./HomeProduct";
import HomeBrand from "./HomeBrand";
import HomeTiles from "./HomeTiles";

const versions = { 1: HomeProduct, 2: HomeBrand, 3: HomeTiles };

const HomePage = ({ version }: { version: HomeVersion }) => {
  const Home = versions[version];
  return (
    <div className={`body-wrapper home-v${version}`}>
      <Home />
      <FooterSection />
    </div>
  );
};

export default HomePage;
