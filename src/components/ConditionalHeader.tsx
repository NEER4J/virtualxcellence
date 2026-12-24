"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Home/Header";

export default function ConditionalHeader() {
  // The admin area has its own navigation.
  return usePathname().startsWith("/admin") ? null : <Header />;
}
