import { notFound } from "next/navigation";
import { openPage } from "@/i18n/server";

/** Any address without a page: shows the not-found page in the visitor's own version. */
export default async function Unknown({ params }: { params: Promise<{ locale: string }> }) {
  await openPage(params);
  notFound();
}
