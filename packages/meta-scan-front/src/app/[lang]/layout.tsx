import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allowLanguages, pageTitle, siteUrl } from "@/constans";
import { SiteShell } from "@/ui/organisms/SiteShell";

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
// Only the supported locales match this segment; anything else (e.g. /foo.txt)
// is a truly unmatched path and gets the global not-found with site chrome
// (a notFound() thrown by this root layout itself would yield a bare 404).
export const dynamicParams = false;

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
  return SiteShell({ lang: raw as Language, children });
}
