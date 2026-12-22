import sitemap from "@/app/sitemap";
import { siteRoutes, siteUrl } from "@/constans";
import { getPosts } from "@/services/blogPosts";

// meta-scan's own sitemap.xml (issue #10). Issue #76: thin tool screens
// (/scan, /request-scan) are dropped — AdSense flagged low-value content —
// and the blog/about pages are added.
describe("sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  it("includes ko and en content routes", () => {
    expect(urls).toEqual(
      expect.arrayContaining([
        `${siteUrl}/ko`,
        `${siteUrl}/ko/about`,
        `${siteUrl}/ko/blog`,
        `${siteUrl}/ko/privacy`,
        `${siteUrl}/ko/terms`,
        `${siteUrl}/en`,
        `${siteUrl}/en/about`,
        `${siteUrl}/en/privacy`,
        `${siteUrl}/en/terms`,
      ]),
    );
  });

  it("includes every Korean blog post with lastModified", () => {
    for (const p of getPosts("ko")) {
      const entry = sitemap().find((e) => e.url === `${siteUrl}/ko/blog/${p.slug}`);
      expect(entry?.lastModified).toBe(p.updatedAt ?? p.publishedAt);
    }
  });

  it("drops thin tool screens and personalized results", () => {
    expect(urls.some((u) => /\/(scan|request-scan)(\/|$)/.test(u))).toBe(false);
  });

  // issue #94 — each URL declares its ko/en counterpart via hreflang
  // alternates; the URL set itself is unchanged.
  describe("hreflang alternates (issue #94)", () => {
    const entries = sitemap();

    it("keeps the same URL set (2 locales x routes + blog index + posts)", () => {
      const expected =
        siteRoutes.length * 2 + 2 + getPosts("ko").length + getPosts("en").length;
      expect(entries).toHaveLength(expected);
      expect(new Set(urls).size).toBe(urls.length);
    });

    it("lists the ko/en pair on every URL that has an English version", () => {
      for (const e of entries) {
        const path = e.url.replace(`${siteUrl}/`, "").replace(/^(ko|en)/, "");
        expect(e.alternates?.languages).toEqual({
          ko: `${siteUrl}/ko${path}`,
          en: `${siteUrl}/en${path}`,
        });
      }
    });
  });

  it("includes /ko/prompts and /en/prompts with ko/en alternates (#103)", () => {
    for (const l of ["ko", "en"]) {
      const e = sitemap().find((x) => x.url === `${siteUrl}/${l}/prompts`);
      expect(e?.alternates?.languages).toEqual({
        ko: `${siteUrl}/ko/prompts`,
        en: `${siteUrl}/en/prompts`,
      });
    }
  });
});
