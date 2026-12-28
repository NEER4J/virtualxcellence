import { localePath, versions } from "@/i18n/config";
import { content, getLocale } from "@/i18n/server";
import { getSeoRow } from "@/lib/page-meta";
import { webPage, type Schema } from "@/lib/schema";
import JsonLd from "./JsonLd";

/** Describes the page itself, plus anything entered as schema markup in the admin SEO panel. */
const PageSchema = async ({ path, type, extra = [] }: { path: string; type?: Parameters<typeof webPage>[3]; extra?: Schema[] }) => {
  const locale = getLocale(), here = localePath(locale, path);
  const row = await getSeoRow(here);
  const own = content().seo[path];
  const data = [...(own ? [webPage(here, own.title, own.description, type, versions[locale].lang)] : []), ...extra, ...(row?.schema_markup ? [row.schema_markup] : [])];
  return data.length ? <JsonLd data={data} /> : null;
};

export default PageSchema;
