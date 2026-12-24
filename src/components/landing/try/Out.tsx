import type { ReactNode } from "react";
import { Scene } from "@/components/mock/Shots";
import { isDark, type SceneName } from "@/content/scenes";

/** The result of a tool: one card on a scene. `bare` puts the content straight on the scene. */
const Out = ({ bg, children, bare }: { bg: SceneName; children: ReactNode; bare?: boolean }) => (
  <div className={`try__out shot${isDark(bg) ? " is-night" : ""}`}><Scene bg={bg} />{bare ? children : <div className="sh"><div className="sh-card">{children}</div></div>}</div>
);

export default Out;
