import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "canonical-tag",
  lang: "en",
  title: "Canonical Tags: One Page, Many URLs, One Winner",
  description:
    "When one page opens at several URLs, Google shows only one. How canonical tags pick it, mistakes that drop pages from search, and what to ask your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "indexing",
  summary: [
    "A canonical tag is a one-line note telling search engines \"the preferred address for this page is this one\". It sits in the head of the page's HTML (the page's source code).",
    "To a person it's the same page, but to a search engine a slightly different URL is a different page: http vs https, with or without www, a trailing slash, or a tracking tag such as utm. Canonical is the easiest way to say which address should appear in results.",
    "A wrong canonical can remove important pages from search entirely. Below: how to check it yourself and request text for your developer. To run the check with an AI assistant, use our [copy-ready AI prompts](/en/prompts).",
  ],
  sections: [
    {
      heading: "Why marketers and PMs should know this",
      blocks: [
        {
          type: "p",
          text: "Run a campaign and one landing page spreads across many URLs: newsletter links with utm tags, ad links, product lists with sort or filter options. On most sites, all of the following show the same content.",
        },
        {
          type: "code",
          text: "https://example.com/shoes\nhttps://www.example.com/shoes\nhttp://example.com/shoes\nhttps://example.com/shoes/\nhttps://example.com/shoes?utm_source=newsletter\nhttps://example.com/shoes?sort=price",
        },
        {
          type: "p",
          text: "When Google finds a group like this, it picks one as the representative, shows it in results and hides the rest. There are two risks. Google may pick an address you didn't want, such as one with an ad tracking tag. And signals such as links from other sites get split across several addresses instead of adding up.",
        },
        {
          type: "p",
          text: "AI answers inherit this. Google's AI Overviews choose sources from Google's search index (the store of pages Google has collected), so whichever address is the representative there carries through. Other AI search services also cite public web addresses, so a single, tidy preferred URL is what gets quoted.",
        },
      ],
    },
    {
      heading: "What it looks like and how to use it",
      blocks: [
        { type: "code", text: '<link rel="canonical" href="https://example.com/shoes" />' },
        {
          type: "list",
          items: [
            "**Use full addresses**: a short '/shoes' works, but writing out 'https://' and the domain leaves no room for misreading.",
            "**Point to itself**: even pages with no duplicates benefit from a canonical pointing to their own address, so tagged versions shared around still resolve cleanly.",
            "**Only one per page**: with two or more, Google may ignore them all. Site builders and plugins sometimes each add their own, so check.",
            "**In the head**: a canonical placed in the body of the page is ignored.",
          ],
        },
        {
          type: "callout",
          label: "Key point",
          text: "Canonical is a hint, not a command. Google weighs canonical tags, redirects (automatic forwarding to another address), internal links and the sitemap (the file listing your site's pages) together. Make all of those point to the same address.",
        },
      ],
    },
    {
      heading: "Redirect or canonical?",
      blocks: [
        {
          type: "p",
          text: "A redirect automatically sends people and crawlers from an old address to a new one; a \"301\" redirect means the move is permanent. It looks similar to canonical, but it fits different situations.",
        },
        {
          type: "table",
          head: ["Method", "Signal strength", "When to use it"],
          rows: [
            ["301 redirect", "Strong", "The old address is no longer needed (http→https, www unification, moved pages)"],
            ["rel=canonical", "Medium", "Both addresses must stay usable (sort/filter options, print versions, tracking tags)"],
            ["Only preferred URLs in the sitemap", "Weak", "A supporting signal alongside the others"],
          ],
        },
        {
          type: "p",
          text: "For http/https or www variants, nobody needs to stay on the old address, so a redirect is the right answer. For a product list sorted by price, people need that address, so you can't remove it; declare the canonical instead.",
        },
      ],
    },
    {
      heading: "Mistakes that make pages vanish from search",
      blocks: [
        { type: "h3", text: "Every page points to the home page" },
        {
          type: "p",
          text: "Put a single canonical in the site's shared layout and every page declares the same address as preferred. Google may then treat all other pages as duplicates of home and drop them from results. If none of your blog posts or product pages show up in search, this is the first thing to suspect.",
        },
        { type: "h3", text: "A staging address slips in" },
        {
          type: "p",
          text: "If the site address comes from a configuration setting, the live site's canonical can end up pointing at a test server. Check right after a launch or redesign.",
        },
        { type: "h3", text: "Canonical combined with noindex" },
        {
          type: "p",
          text: "\"Another address is preferred\" (canonical) and \"keep this page out of search\" ([noindex](/en/blog/noindex-check)) say different things. Together they send mixed signals. Use canonical to merge duplicates and noindex to remove a page; pick one.",
        },
        { type: "h3", text: "Translations pointing to one language" },
        {
          type: "p",
          text: "If the English page's canonical points to the Korean page, the English page drops out of search. Each language version should be canonical to itself, with hreflang (markup linking language versions) describing how they relate. See [hreflang setup](/en/blog/hreflang).",
        },
      ],
    },
    {
      heading: "How to check it yourself",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**View the page source**: right-click the page, choose \"View page source\", press Ctrl+F (Cmd+F on Mac) and search for canonical. The address should be the live address of the page you're looking at.",
            "**Compare several pages**: check the home page, a blog post and a product page, and make sure they don't all point to the same address.",
            "**Search Console URL Inspection**: in Google Search Console (Google's free site management tool), compare \"User-declared canonical\" with \"Google-selected canonical\". If they differ, Google didn't accept yours.",
            "**Run a checker**: META_SCAN's Indexing card checks whether a page has a canonical. For an AI-assisted review, use the \"Indexing and crawl paths\" prompt from our copy-ready AI prompts page (Prompts in the top menu).",
          ],
        },
        {
          type: "p",
          text: "If Google ignored your canonical, check in order: do internal links point to a different address (for example, with a trailing slash)? Does the [sitemap](/en/blog/sitemap-xml) list non-preferred addresses? Is the canonical target a missing page (404), a redirect, or noindex?",
        },
      ],
    },
    {
      heading: "What to ask your developer",
      blocks: [
        {
          type: "list",
          items: [
            "Does every page have exactly one self-referencing canonical, written as a full address?",
            "Is it computed per page rather than hard-coded once in the shared layout?",
            "Is the live site free of staging addresses in canonicals?",
            "Do http→https and www variants 301-redirect to one address?",
            "Do URLs with utm or other tracking tags point their canonical to the clean address?",
            "Is each language version canonical to itself?",
          ],
        },
        {
          type: "callout",
          label: "Request text you can send",
          text: "Some pages appear in search with tracking parameters in the URL, so I'd like to tidy up our preferred URLs. Please add a self-referencing canonical with the full https address to every page, and make URLs with utm or other parameters point their canonical to the clean address. Please also confirm that http and www addresses 301-redirect to the preferred one. Once it's live, could you send me the canonical values for the home page, a blog post and a product page?",
        },
        {
          type: "p",
          text: "If a page doesn't appear in search at all, canonical may be only one of several causes. Work through [why your site isn't on Google](/en/blog/site-not-on-google) step by step.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Is there a penalty for not having a canonical?",
      a: "No direct penalty; Google picks one itself. But it may pick an address you didn't want, or split signals, so a self-referencing canonical is recommended.",
    },
    {
      q: "Can a canonical point to another domain?",
      a: "Yes. When the same article is republished on other sites or platforms, pointing the canonical at the original is common. Confirm the publisher actually includes it.",
    },
    {
      q: "Should pages 2 and 3 of a list point to page 1?",
      a: "No. They have different content, so each is canonical to itself. Pointing them all to page 1 makes posts or products deeper in the list harder to discover.",
    },
  ],
  related: ["site-not-on-google", "noindex-check", "sitemap-xml"],
  references: [
    {
      title: "Google Search Central: Consolidate duplicate URLs",
      url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
    },
    {
      title: "Google Search Central: What is canonicalization",
      url: "https://developers.google.com/search/docs/crawling-indexing/canonicalization",
    },
    {
      title: "Google Search Central: Redirects and Google Search",
      url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects",
    },
    { title: "RFC 6596: The Canonical Link Relation", url: "https://www.rfc-editor.org/rfc/rfc6596" },
  ],
};
