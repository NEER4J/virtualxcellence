import "@fontsource-variable/google-sans-flex";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@/scss/base.scss";
import "@/scss/site.scss";
import "@/scss/landing.scss";
import "@/scss/pages.scss";
import "@/scss/landing-pages.scss";
import "@/scss/visuals.scss";
import "@/scss/shots.scss";
import "@/scss/showcase.scss";
import "@/scss/articles.scss";
import "@/scss/rtl.scss";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import Header from "@/components/Home/Header";
import OrganizationSchema from "@/components/SEO/OrganizationSchema";
import LoadAhead from "@/components/site/LoadAhead";
import { company } from "@/content/company";
import { VersionProvider } from "@/i18n/client";
import { locales, versions } from "@/i18n/config";
import { openPage } from "@/i18n/server";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

interface Props { children: React.ReactNode; params: Promise<{ locale: string }> }

/** Defaults. Each page adds its own title, description and address. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c } = await openPage(params);
  const images = ["/og.png"];
  return {
    metadataBase: new URL(company.url),
    title: company.name,
    description: c.company.summary,
    other: { "google-site-verification": "sLIGe2V7D_lpIjPuA3dT7ZOVX-GS72SKeyByuzSdazs" },
    openGraph: { title: company.name, description: c.company.summary, type: "website", images },
    twitter: { card: "summary_large_image", title: company.name, description: c.company.summary, images },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default async function SiteLayout({ children, params }: Props) {
  const { locale, c } = await openPage(params);
  return (
    <html lang={versions[locale].lang} dir={versions[locale].dir} suppressHydrationWarning={true}>
      <body suppressHydrationWarning={true}>
        <VersionProvider locale={locale} ui={c.ui}>
          <Header nav={c.nav} />
          <div id="main" tabIndex={-1}>{children}</div>
        </VersionProvider>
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

