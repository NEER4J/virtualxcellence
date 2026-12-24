"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Home/Header";
import { homeVersion } from "@/content/site";

export default function ConditionalHeader() {
  const pathname = usePathname();
  // The admin area has its own navigation.
  if (pathname.startsWith("/admin")) return null;
  const preview = pathname.match(/^\/design\/([123])$/);
  return <Header version={preview ? Number(preview[1]) : homeVersion} />;
}
