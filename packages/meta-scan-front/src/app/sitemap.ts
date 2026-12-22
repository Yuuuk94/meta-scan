import type { MetadataRoute } from "next";
import { allowLanguages, siteRoutes, siteUrl } from "@/constans";
import { getPosts } from "@/services/blogPosts";

type Entry = MetadataRoute.Sitemap[number];

// meta-scan's own sitemap.xml (issue #10) — one entry per locale x content
// route, plus the blog index and posts for locales that have posts (#76).
//
// issue #94 — every entry also lists its hreflang alternates (ko/en pair).
// A path that exists in only one locale lists just itself.
const withAlternates = (
  path: string,
  locales: Language[],
  perLocale: (locale: Language) => Omit<Entry, "url" | "alternates"> = () => ({}),
): Entry[] => {
  const languages = Object.fromEntries(
    locales.map((l) => [l, `${siteUrl}/${l}${path}`]),
  );
  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}${path}`,
    ...perLocale(locale),
    alternates: { languages },
  }));
};

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = allowLanguages as Language[];
  const withPosts = locales.filter((l) => getPosts(l).length > 0);
  const slugs = [...new Set(withPosts.flatMap((l) => getPosts(l).map((p) => p.slug)))];

  return [
    ...siteRoutes.flatMap((route) => withAlternates(route, locales)),
    ...withAlternates("/blog", withPosts, (l) => ({
      lastModified: getPosts(l)[0].publishedAt,
    })),
    ...slugs.flatMap((slug) =>
      withAlternates(
        `/blog/${slug}`,
        withPosts.filter((l) => getPosts(l).some((p) => p.slug === slug)),
        (l) => {
          const p = getPosts(l).find((x) => x.slug === slug)!;
          return { lastModified: p.updatedAt ?? p.publishedAt };
        },
      ),
    ),
  ];
}
