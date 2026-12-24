import "@fontsource-variable/google-sans-flex";
import "@/scss/base.scss";
import "@/scss/site.scss";
import "@/scss/landing.scss";
import "@/scss/pages.scss";
import "@/scss/landing-pages.scss";
import "@/scss/visuals.scss";
import "@/scss/mock.scss";
import "@/scss/shots.scss";
import "@/scss/showcase.scss";
import "@/scss/articles.scss";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import ConditionalHeader from "@/components/ConditionalHeader";
import OrganizationSchema from "@/components/SEO/OrganizationSchema";
import LoadAhead from "@/components/site/LoadAhead";
import { company } from "@/content/company";

// Default metadata - will be overridden by individual pages
export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: "Virtual Xcellence | Enterprise Technology & Transformation",
  description: company.summary,
  other: {
    "google-site-verification": "sLIGe2V7D_lpIjPuA3dT7ZOVX-GS72SKeyByuzSdazs",
  },
  openGraph: { title: "Virtual Xcellence", description: company.summary, type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Virtual Xcellence", description: company.summary, images: ["/og.png"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body suppressHydrationWarning={true}>
        <ConditionalHeader />
        <div id="main" tabIndex={-1}>{children}</div>
        <LoadAhead />
        <OrganizationSchema />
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

