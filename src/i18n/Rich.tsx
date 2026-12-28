import { Fragment, type ReactNode } from "react";
import Link from "./Link";

/**
 * A sentence with links, quieter words or small elements in it, so a translation can place them where they belong:
 * "Ask for a [regional reference](/contact)", "put AI to work, *and know who is accountable*", "old systems {photo} modernized".
 */
const Rich = ({ text, slots = {}, link }: { text: string; slots?: Record<string, ReactNode>; /** Class of the links. */ link?: string }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\)|\*[^*]+\*|\{\w+\})/).map((part, i) => {
      const a = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/), em = part.match(/^\*([^*]+)\*$/), slot = part.match(/^\{(\w+)\}$/);
      return <Fragment key={i}>{a ? <Link href={a[2]} className={link}>{a[1]}</Link> : em ? <em>{em[1]}</em> : slot ? slots[slot[1]] : part}</Fragment>;
    })}
  </>
);

export default Rich;
