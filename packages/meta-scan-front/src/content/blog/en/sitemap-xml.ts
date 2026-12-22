import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "sitemap-xml",
  lang: "en",
  title: "sitemap.xml: Get New Pages Found by Search Faster",
  description:
    "New pages slow to show up in search? Check your sitemap. What it does, what to include, how to submit it, and what to ask your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "indexing",
  summary: [
    "A sitemap (sitemap.xml) is a list of pages you hand to search engines, saying \"these are the pages we want to appear in results\". Google can find pages by following links without one, but brand-new sites and new pages with few links pointing to them can take longer to be found.",
    "What you put in it matters more than having it. List only the main addresses you want in search, and leave out hidden pages, moved addresses, and duplicates so search engines aren't confused about what you want.",
  ],
  sections: [
    {
      heading: "What a sitemap does for the business",
      blocks: [
        {
          type: "p",
          text: "Before a search engine can show a page, it has to know the page exists. That step is called discovery. The next step, where it reads the page and adds it to its search database, is called indexing. A sitemap helps with discovery. It matters most for pages that are weakly linked inside your site: a landing page launched in a hurry for a campaign, or an event page that isn't in the menu yet.",
        },
        {
          type: "p",
          text: "The second benefit is visibility. Once you submit a sitemap in Google Search Console (Google's free tool that shows how Google sees your site), you can see how many of the listed pages actually made it into search and why the rest didn't, grouped by sitemap. That lets you report something like \"of the 30 posts we published this month, this many are in Google\".",
        },
        {
          type: "callout",
          label: "Key point",
          text: "A sitemap helps pages get found. It does not guarantee indexing. If a listed page is thin or duplicates another page, Google may still leave it out.",
        },
      ],
    },
    {
      heading: "What a sitemap looks like",
      blocks: [
        {
          type: "p",
          text: "A sitemap is an XML file (plain text wrapped in standard tags) that follows the format defined at sitemaps.org. It usually lives at `yourdomain.com/sitemap.xml`, and opening it in a browser shows a list of addresses. Each entry has the page address (`loc`) and, optionally, the date it was last changed (`lastmod`).",
        },
        {
          type: "code",
          text: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://yourdomain.com/</loc>\n    <lastmod>2026-11-01</lastmod>\n  </url>\n  <url>\n    <loc>https://yourdomain.com/blog/first-post</loc>\n    <lastmod>2026-11-10</lastmod>\n  </url>\n</urlset>',
        },
        {
          type: "p",
          text: "Many generators also add `changefreq` and `priority`, but Google says it ignores both. `lastmod`, on the other hand, is only useful when it reflects a real content change. If every page gets the same deploy timestamp, Google learns not to trust it.",
        },
        {
          type: "p",
          text: "One file can hold up to 50,000 addresses or 50MB uncompressed. Beyond that, split it into several files and create a sitemap index that lists them, then submit only the index. Even small sites benefit from splitting by type (blog, products, other pages), because Search Console then reports indexing for each group separately.",
        },
      ],
    },
    {
      heading: "What to include and what to leave out",
      blocks: [
        {
          type: "p",
          text: "A sitemap is a request: \"please index these\". If it also contains pages marked \"don't index this\", the signals conflict. That's why Search Console shows warnings like \"Submitted URL marked noindex\". What noindex is and how to check for it is covered in [how to check for an accidental noindex](/en/blog/noindex-check).",
        },
        {
          type: "table",
          head: ["Include", "Leave out"],
          rows: [
            ["Pages you want in search results", "Pages marked noindex"],
            ["Addresses that load normally (200)", "Addresses that redirect elsewhere or don't exist (404)"],
            ["The main version of duplicate content", "Duplicates such as addresses with tracking parameters"],
            ["https addresses on your live domain", "Dev servers, http, or other domains"],
          ],
        },
        {
          type: "p",
          text: "META_SCAN's own sitemap once listed the scan progress and result screens. Those are tool screens that only mean something once you enter a URL, so on their own they have almost nothing to read. They now carry noindex and are out of the sitemap.",
        },
      ],
    },
    {
      heading: "How to submit it",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**List it in robots.txt**: add `Sitemap: https://yourdomain.com/sitemap.xml` at the bottom. Google, Bing, and Naver all read that line. See [how to check robots.txt](/en/blog/robots-txt) if you're not sure what that file is.",
            "**Google Search Console**: under Indexing > Sitemaps, enter the address and submit. You'll see the processing status and how many addresses were discovered.",
            "**Bing Webmaster Tools**: you can import sites and sitemaps from your Search Console account. Bing's index is also used by some AI search services, so if you care about [being cited in AI answers](/en/blog/ai-search-citation), register there too.",
          ],
        },
        {
          type: "p",
          text: "Google used to accept a \"ping\" to a special address to announce sitemap updates, but retired it in 2023. The official methods now are the robots.txt line, Search Console submission, and accurate lastmod dates.",
        },
      ],
    },
    {
      heading: "What to check afterwards, and what to ask your developer",
      blocks: [
        {
          type: "list",
          items: [
            "Is the status in Search Console's Sitemaps screen 'Success'? 'Couldn't fetch' usually means the address returns 404 or is blocked by robots.txt.",
            "Is the number of discovered pages close to what you expect?",
            "In the Pages report, filtered by sitemap, what reasons are given for pages that aren't indexed?",
          ],
        },
        {
          type: "p",
          text: "For your developer, a request like this works:",
        },
        {
          type: "list",
          items: [
            "Does the sitemap update automatically when we publish a new page? If it's maintained by hand, can we generate it automatically?",
            "Please confirm the sitemap contains no noindex pages, redirects, 404s, or dev-server addresses.",
            "Is `lastmod` set to the real change date, rather than the same date on every page?",
            "Is there a `Sitemap:` line in robots.txt, and is the sitemap submitted in Search Console and Bing Webmaster Tools?",
          ],
        },
        {
          type: "p",
          text: "If you'd rather have an AI assistant do this review, the copy-ready AI prompts page (Prompts in the top menu, `/en/prompts`) has a sitemap audit prompt. If pages still don't appear after you've submitted the sitemap, go through [why your site isn't on Google](/en/blog/site-not-on-google) step by step.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Does a small site with ten pages need a sitemap?",
      a: "Not strictly. Google finds the pages of a small, well-linked site on its own. But it costs almost nothing to create and makes indexing status much easier to follow in Search Console, so it's still worth having.",
    },
    {
      q: "Do I need to resubmit after changing the sitemap?",
      a: "Not if the address stays the same. Google rereads submitted sitemaps periodically. If it's urgent, resubmit the same address in Search Console to request reprocessing.",
    },
    {
      q: "Why isn't a page indexed even though it's in the sitemap?",
      a: "A sitemap helps discovery but doesn't guarantee indexing. Thin content, duplication, or a noindex tag can all keep a page out. Search Console's Pages report shows the specific reason.",
    },
    {
      q: "Can I include images or videos?",
      a: "Yes, there are extensions for images, video, and news. For a typical business site, listing page addresses accurately is enough.",
    },
  ],
  related: ["site-not-on-google", "robots-txt", "noindex-check"],
  references: [
    { title: "sitemaps.org: Sitemaps XML format", url: "https://www.sitemaps.org/protocol.html" },
    {
      title: "Google Search Central: Build and submit a sitemap",
      url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap",
    },
    {
      title: "Google Search Central: Manage your sitemaps with sitemap index files",
      url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps",
    },
    {
      title: "Google Search Central Blog: Sitemaps ping endpoint is going away",
      url: "https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping",
    },
    { title: "Bing Webmaster Tools", url: "https://www.bing.com/webmasters" },
  ],
};
