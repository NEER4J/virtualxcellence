import type { Metadata } from "next";
import { GccPage } from "@/components/site/GccPage";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await pageMeta("/saudi-arabia-gcc", "Saudi Arabia & GCC", "AI, software and cybersecurity delivery for Saudi Arabia and the GCC, planned around data location, NCA and PDPL requirements and Arabic users.");
  return { ...meta, alternates: { ...meta.alternates, languages: { en: "/saudi-arabia-gcc", ar: "/ar/saudi-arabia-gcc" } } };
}

export default GccPage;
