import ShotTile from "@/components/mock/ShotTile";
import { ArrowIcon } from "@/components/site/Icons";
import { demoShots } from "@/content/landing/shots-company";

const demos = [["knowledge-search", "Knowledge search that respects permissions"], ["invoice-agent", "An invoice agent that knows when to stop"], ["impact", "Before and after, with your own numbers"]];

/** Small previews of the three demos. Pass base="/lab" to link from another page. */
const DemoTiles = ({ base = "" }: { base?: string }) => (
  <ul className="vx-demos">
    {demos.map(([id, title], i) => (
      <li key={id}><a href={`${base}#${id}`}><ShotTile v={demoShots[i]} /><span className="foot">{title}<span className="go"><ArrowIcon /></span></span></a></li>
    ))}
  </ul>
);

export default DemoTiles;
