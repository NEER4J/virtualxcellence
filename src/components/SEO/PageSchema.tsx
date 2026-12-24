import { seo } from "@/content/seo";
import { getSeoRow } from "@/lib/page-meta";
import { webPage, type Schema } from "@/lib/schema";
import JsonLd from "./JsonLd";

/** Describes the page itself, plus anything entered as schema markup in the admin SEO panel. */
const PageSchema = async ({ path, type, language, extra = [] }: { path: string; type?: Parameters<typeof webPage>[3]; language?: string; extra?: Schema[] }) => {
  const row = await getSeoRow(path);
  const own = seo[path];
  const data = [...(own ? [webPage(path, own.title, own.description, type, language)] : []), ...extra, ...(row?.schema_markup ? [row.schema_markup] : [])];
  return data.length ? <JsonLd data={data} /> : null;
};

export default PageSchema;
