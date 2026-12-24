import Visual from "@/components/landing/Visual";
import type { Mock } from "@/components/mock/types";
import { ArrowIcon } from "@/components/site/Icons";

const demos: { id: string; title: string; v: Mock }[] = [
  { id: "knowledge-search", title: "Knowledge search that respects permissions", v: { k: "thread", t: "Omar Haddad", s: "Signed in as manager", st: "+Sourced", src: ["Manager handbook", "6.2"], ask: "Ask about travel, leave or pay", m: [["c", "How do salary increases work?", "09:41"], ["ai", "Reviews take place in April. You may recommend up to four percent.", "09:41"]] } },
  { id: "invoice-agent", title: "An invoice agent that knows when to stop", v: { k: "table", i: "receipt", t: "Supplier invoices", s: "Six this morning", st: "!Ask me 1", c: ["Supplier", "Amount", "State"], r: [["Northfield|Matches", "$640", "+Posted"], ["Harbour Lines|Matches", "$4,200", "+Posted"], ["Lakeview|Matches", "$900", "+Posted"], ["Orion|New bank", "$2,750", "!Ask me"]] } },
  { id: "impact", title: "Before and after, with your own numbers", v: { k: "chart", bars: true, i: "bars", t: "One process", s: "Cost per month", st: "Example", big: "$7,267", d: "less each month", x: ["Today", "After"], a: [16, 8.7], y: [0, 20], u: ["$", "k"], mark: [1, "$8.7k"] } },
];

/** Small previews of the three demos. Pass base="/lab" to link from another page. */
const DemoTiles = ({ base = "" }: { base?: string }) => (
  <ul className="vx-demos">
    {demos.map((d) => (
      <li key={d.id}>
        <a href={`${base}#${d.id}`}>
          <Visual v={d.v} />
          <span className="foot">{d.title}<span className="go"><ArrowIcon /></span></span>
        </a>
      </li>
    ))}
  </ul>
);

export default DemoTiles;
