import ShotTile from "@/components/mock/ShotTile";
import { ArrowIcon } from "@/components/site/Icons";
import Link from "@/i18n/Link";
import { content } from "@/i18n/server";

/** Small previews of the three demos. Pass base="/lab" to link from another page. */
const DemoTiles = ({ base = "" }: { base?: string }) => {
  const { pages: { lab }, shots } = content();
  const demos = [["knowledge-search", lab.search.title], ["invoice-agent", lab.agent.title], ["impact", lab.impact.title]];
  return (
    <ul className="vx-demos">
      {demos.map(([id, title], i) => (
        <li key={id}><Link href={`${base}#${id}`}><ShotTile v={shots.demos[i]} /><span className="foot">{title}<span className="go"><ArrowIcon /></span></span></Link></li>
      ))}
    </ul>
  );
};

export default DemoTiles;
