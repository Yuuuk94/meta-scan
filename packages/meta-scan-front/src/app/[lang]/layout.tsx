import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Big_Shoulders, IBM_Plex_Sans } from "next/font/google";
import { allowLanguages, pageTitle, siteUrl } from "@/constans";
import { RootHeader } from "@/ui/organisms/RootHeader";
import { RootFooter } from "@/ui/organisms/RootFooter";
import { AnalyticsGate } from "@/ui/organisms/AnalyticsGate";
import { AutoAdsScript } from "@/ui/organisms/AutoAdsScript";
import { Loading } from "@/ui/atoms/Loading";
import { themeInitScript } from "@/services/themeInitScript";
import { getDictionary } from "@/dictionaries";

import "@/css/globals.css";

// Zine Index typography (docs/design-system.md §3): condensed display face
// for headlines/numbers, IBM Plex Sans for everything else. Replaces the
// prior Roboto/Geist Mono pairing from the superseded ADR-004 palette.
//
// design-system.md names "Big Shoulders Display" specifically, but Google
// Fonts has since folded Display/Text/Inline/Stencil into one variable
// family ("Big Shoulders") — next/font/google only exposes the merged
// family, so this loads that at the same 700/800/900 weights instead.
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  weight: ["700", "800", "900"],
  subsets: ["latin"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const meta = {
  title: pageTitle,
  description: "Based url, meta tag scanner, seo checker",
};

// issue #48 domain-migration — these used to be hardcoded to
// `https://example.com`, which never followed the real deployed domain
// (withmay.com -> meta-scan.biz) and never will as it changes again. Now
// sourced from the same `siteUrl` constant (`NEXT_PUBLIC_META_SCAN_URL`)
// robots.ts/sitemap.ts already use — no domain string hardcoded here.
//
// `google-adsense-account` (also issue #48) is one of the site-ownership
// verification signals AdSense's review can check; gated on
// `NEXT_PUBLIC_ADSENSE_CLIENT_ID` the same way AutoAdsScript/AdSlot are —
// unset renders no meta tag at all rather than one with an empty content.
const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

export const metadata: Metadata = {
  ...meta,
  openGraph: {
    ...meta,
    url: siteUrl,
    siteName: "meta scan biz",
    images: [{ url: `${siteUrl}/og.png` }],
  },
  other: {
    "naver-site-verification": "e9053dabe6509257898e2669916eb487e16e6f5b",
    ...(adsenseClientId ? { "google-adsense-account": adsenseClientId } : {}),
  },
};

// issue #94 — this is the root layout, and it must not call cookies()/headers():
// any such call makes every page render per request (no-store, 2.5s TTFB).
// Locale comes from the URL [lang] param; theme is applied in the browser by
// the inline <head> script, so no `data-theme` is server-rendered.
export function generateStaticParams() {
  return allowLanguages.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: raw } = await params;
  // issue #76 — an unknown first segment (e.g. /foo.txt, which the middleware
  // lets through as a "public file") used to render the home page with 200.
  if (!allowLanguages.includes(raw)) notFound();
  const lang = raw as Language;
  // The server-rendered header/footer status starts "pending" and
  // <ServiceStatus> resolves it with one client-side ping (issue #44) — an
  // SSR ping here would be baked in at build time for a static page.
  const ready: ServiceReadyStatus = "pending";
  const cookieConsentT = (await getDictionary(lang)).cookieConsent;
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${bigShoulders.variable} ${ibmPlexSans.variable} antialiased`}
      >
        <div className="min-h-screen bg-background">
          <RootHeader lang={lang} ready={ready} />
          <main className="min-h-screen">
            <Suspense fallback={<Loading />}>{children}</Suspense>
          </main>
          <RootFooter lang={lang} ready={ready} />
          {/* issue #19 analytics-integration — GA4, gated on
           * NEXT_PUBLIC_GA_MEASUREMENT_ID + user consent. */}
          <AnalyticsGate lang={lang} t={cookieConsentT} />
          {/* issue #48 domain-migration — Google Auto Ads global loader,
           * gated on NEXT_PUBLIC_ADSENSE_CLIENT_ID, mounted once here. */}
          <AutoAdsScript />
        </div>
      </body>
    </html>
  );
}
