import "@fontsource-variable/google-sans-flex";
import "@/scss/base.scss";
import "@/scss/site.scss";
import "@/scss/landing.scss";
import "@/scss/pages.scss";
import "@/scss/landing-pages.scss";
import "@/scss/visuals.scss";
import "@/scss/shots.scss";
import "@/scss/showcase.scss";
import "@/scss/articles.scss";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { company } from "@/content/company";
import { en } from "@/content/en";
import { VersionProvider } from "@/i18n/client";
import { setLocale } from "@/i18n/server";

/** The admin area and what is left of the original website template. Not part of the public site. */
export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: "Virtual Xcellence | Enterprise Technology & Transformation",
  description: company.name,
  other: {
    "google-site-verification": "sLIGe2V7D_lpIjPuA3dT7ZOVX-GS72SKeyByuzSdazs",
  },
  openGraph: { title: "Virtual Xcellence", description: company.name, type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Virtual Xcellence", description: company.name, images: ["/og.png"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

interface OtherLayoutProps {
  children: React.ReactNode;
}

export default function OtherLayout({ children }: OtherLayoutProps) {
  // Some template pages share parts of the public site, which need a version.
  setLocale("en");
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body suppressHydrationWarning={true}>
        <VersionProvider locale="en" ui={en.ui}><div id="main" tabIndex={-1}>{children}</div></VersionProvider>
        <Analytics />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RFKV5VTR60"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RFKV5VTR60');
          `}
        </Script>
      </body>
    </html>
  );
}

