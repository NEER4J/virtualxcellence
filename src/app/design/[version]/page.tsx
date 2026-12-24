import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/components/homepage";
import { homeVersions, type HomeVersion } from "@/content/site";

export const metadata: Metadata = { title: "Home page design preview", robots: "noindex, nofollow" };

const all = [1, 2, 3] as HomeVersion[];

/** Side-by-side previews for choosing a home page. Delete this route once a design is chosen. */
export default async function DesignPreview({ params }: { params: Promise<{ version: string }> }) {
  const version = Number((await params).version) as HomeVersion;
  if (!all.includes(version)) notFound();
  return (
    <>
      <HomePage version={version} />
      <nav className="vx design-switch" aria-label="Design previews">
        {all.map((v) => (
          <Link key={v} href={`/design/${v}`} aria-current={v === version ? "page" : undefined}>{v}. {homeVersions[v]}</Link>
        ))}
      </nav>
    </>
  );
}
