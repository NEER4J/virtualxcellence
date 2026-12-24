import type { MetadataRoute } from "next";
import { company } from "@/content/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || company.url}/sitemap.xml`,
  };
}
