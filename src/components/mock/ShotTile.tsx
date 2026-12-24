import InView from "@/components/landing/InView";
import type { Shot } from "./shot-types";
import { Scene, ShotCard } from "./Shots";

/** A small mockup on its background. Decorative: the text beside it carries the meaning. */
const ShotTile = ({ v, className = "" }: { v: Shot; className?: string }) => (
  <InView className={`shot ${className}`} hidden><Scene bg={v.bg} /><ShotCard v={v} /></InView>
);

export default ShotTile;
