import type { Metadata } from "next";
import { GccPageArabic } from "@/components/site/GccPage";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await pageMeta("/ar/saudi-arabia-gcc", "المملكة العربية السعودية ودول الخليج", "حلول الذكاء الاصطناعي والبرمجيات والأمن السيبراني للمملكة العربية السعودية ودول الخليج.");
  return { ...meta, alternates: { ...meta.alternates, languages: { en: "/saudi-arabia-gcc", ar: "/ar/saudi-arabia-gcc" } } };
}

export default GccPageArabic;
