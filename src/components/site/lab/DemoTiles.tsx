import { ArrowIcon } from "@/components/site/Icons";

/** Small previews of the three demos. Pass base="/lab" to link from another page. */
const DemoTiles = ({ base = "" }: { base?: string }) => (
  <ul className="vx-demos">
    <li>
      <a href={`${base}#knowledge-search`}>
        <span className="ask">
          <span>How do salary increases work?</span>
          <span>Reviews take place in April. Managers may recommend an increase of up to four percent.</span>
          <span>Manager handbook, section 6.2</span>
        </span>
        <span className="foot">Knowledge search that respects permissions <span className="go"><ArrowIcon /></span></span>
      </a>
    </li>
    <li>
      <a href={`${base}#invoice-agent`}>
        <span className="rows">
          <span><i>Supplies</i><i>$640</i><i>Posted</i></span>
          <span><i>Freight</i><i>$4,200</i><i>Posted</i></span>
          <span className="is-human"><i>New bank details</i><i>$2,750</i><i>Ask me</i></span>
        </span>
        <span className="foot">An invoice agent that knows when to stop <span className="go"><ArrowIcon /></span></span>
      </a>
    </li>
    <li>
      <a href={`${base}#impact`}>
        <span className="bars"><span>Today<b /></span><span>With automation<b /></span></span>
        <span className="foot">Before and after, with your own numbers <span className="go"><ArrowIcon /></span></span>
      </a>
    </li>
  </ul>
);

export default DemoTiles;
