import { Suspense } from "react";
import { Big_Shoulders, IBM_Plex_Sans } from "next/font/google";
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

// issue #94 — the <html> shell shared by the [lang] root layout and the global
// not-found (which Next requires to bring its own <html> when there is no
// top-level layout). Must not read cookies()/headers(): the locale is passed
// in, the theme is applied by the inline head script.
export async function SiteShell({
  lang,
  children,
}: {
  lang: Language;
  children: React.ReactNode;
}) {
  // The header/footer status starts "pending" and <ServiceStatus> resolves it
  // with one client-side ping (issue #44) — an SSR ping would be baked in at
  // build time for a static page.
  const ready: ServiceReadyStatus = "pending";
  const cookieConsentT = (await getDictionary(lang)).cookieConsent;
  return (
    <html lang={lang} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- app-router root layout head, not pages/_document */}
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
