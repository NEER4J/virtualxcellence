"use client";
import { tools } from "@/content/en/tools";
import Tool, { type ToolProps } from "../Tool";
import type { ToolId } from "../types";

const Version = ({ id, children }: ToolProps) => <Tool id={id} s={tools[id as ToolId]}>{children}</Tool>;

export default Version;
