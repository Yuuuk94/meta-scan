import { getPost, getPosts } from "@/services/blogPosts";
import { parseInline } from "@/services/parseInline";
import type { BlogBlock } from "@/content/blog/types";

// issue #94 — posts link, in the body text, to the other posts whose topic
// they mention (not only the bottom "related" list). Helps crawl discovery
// ("discovered - currently not indexed") and readers.
const blockTexts = (b: BlogBlock): string[] => {
  if (b.type === "list") return b.items;
  if (b.type === "table") return b.rows.flat();
  if (b.type === "code") return [];
  return [b.text];
};

const bodyLinks = (lang: Language, slug: string) => {
  const post = getPost(lang, slug)!;
  const texts = post.sections.flatMap((s) => s.blocks.flatMap(blockTexts));
  return texts
    .flatMap((t) => parseInline(t))
    .flatMap((t) => (t.type === "link" ? [t.href] : []))
    .filter((href) => href.startsWith("/"));
};

describe.each([["ko"], ["en"]] as const)("blog in-body links (%s)", (lang) => {
  const posts = getPosts(lang);

  it.each(posts.map((p) => [p.slug]))("%s links to 2+ other posts in its body", (slug) => {
    const targets = new Set(bodyLinks(lang, slug).filter((h) => h.startsWith(`/${lang}/blog/`)));
    targets.delete(`/${lang}/blog/${slug}`);
    expect(targets.size).toBeGreaterThanOrEqual(2);
  });

  it.each(posts.map((p) => [p.slug]))(
    "%s only links to existing same-locale posts (or the prompts page), never itself",
    (slug) => {
      for (const href of bodyLinks(lang, slug)) {
        // issue #109 — the copy-ready AI prompts page is the one allowed non-post target.
        if (href === `/${lang}/prompts`) continue;
        const m = href.match(new RegExp(`^/${lang}/blog/([a-z0-9-]+)$`));
        expect(m).not.toBeNull();
        expect(m![1]).not.toBe(slug);
        expect(getPost(lang, m![1])).toBeDefined();
      }
    },
  );
});
