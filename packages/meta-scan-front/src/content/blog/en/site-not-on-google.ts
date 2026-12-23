import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "site-not-on-google",
  lang: "en",
  title: "Site Not Showing Up on Google? 7 Things to Check",
  description:
    "If your brand isn't on Google, the cause is usually a settings mistake. How marketers and PMs can check it themselves, plus a checklist for your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "indexing",
  isHub: true,
  summary: [
    "There are two broad reasons a site doesn't show up. Either Google **couldn't fetch the pages** (access blocked, server errors), or it fetched them and **decided not to list them** (a \"keep out of search\" tag, duplicates, thin content).",
    "Work through the seven checks below in order and you'll find most causes. The early ones are settings mistakes a developer can fix in minutes; the later ones need content and time.",
    "A site that isn't on Google will struggle to appear in AI answers from ChatGPT, Perplexity or Google AI Overviews too, so this check is also where AI visibility work begins.",
  ],
  sections: [
    {
      heading: "1. Confirm it really isn't there",
      blocks: [
        {
          type: "p",
          text: "One term first. Google visits pages and fetches their content (**crawling**), then stores the ones worth showing in a huge catalog (the **index**). Search results come from the index. \"We're not on Google\" almost always means \"we're not in the index\".",
        },
        {
          type: "p",
          text: "Type `site:yourdomain.com` into Google to see roughly which pages are indexed. Zero results means nothing is indexed. A handful of results points to a different problem: you're indexed but ranking low. The fixes for those two situations are completely different.",
        },
        {
          type: "p",
          text: "For a precise answer, use Google Search Console, Google's free dashboard for site owners. Paste a URL into **URL Inspection** and it tells you whether the URL is on Google and, if not, why. If your site isn't set up in Search Console yet, ask your developer or site admin to do that first.",
        },
        {
          type: "callout",
          label: "When to just wait",
          text: "A brand-new site can take days to weeks to get indexed even when nothing is wrong. If it's still at zero after a month, one of the items below is probably the cause.",
        },
      ],
    },
    {
      heading: "2. Is the front door locked? (robots.txt)",
      blocks: [
        {
          type: "p",
          text: "robots.txt is a short rules file at the root of your site that tells crawlers where they may and may not go. Open `https://yourdomain.com/robots.txt` in a browser. If you see the two lines below, every search engine is blocked. It's common for a setting added during development to survive into the public launch.",
        },
        { type: "code", text: "User-agent: *\nDisallow: /" },
        {
          type: "p",
          text: "Having no robots.txt at all is fine; Google treats that as no restrictions. Syntax and common mistakes are covered in [how to check robots.txt](/en/blog/robots-txt).",
        },
      ],
    },
    {
      heading: "3. Is there a \"keep out of search\" tag by mistake? (noindex)",
      blocks: [
        {
          type: "p",
          text: "noindex is an instruction on a page that says \"don't put this page in search results\". Google can read the page and still leave it out. Common causes: WordPress's \"Discourage search engines from indexing this site\" option, staging settings that went live, and some SEO plugin defaults.",
        },
        {
          type: "p",
          text: "To check yourself, right-click the page, choose \"View page source\" and search for `noindex`. It can also be sent invisibly in the server response (`X-Robots-Tag`), so if you still suspect it, ask a developer to check. More in [how to check for noindex](/en/blog/noindex-check).",
        },
        {
          type: "callout",
          label: "Common confusion",
          text: "Google can't read a page that robots.txt blocks, so it never sees a noindex on that page either. To remove a page from search, use noindex, not robots.txt.",
        },
      ],
    },
    {
      heading: "4. Is there a page list (sitemap), and was it submitted?",
      blocks: [
        {
          type: "p",
          text: "A [sitemap](/en/blog/sitemap-xml) (`sitemap.xml`) is a list you hand to search engines saying \"here are our pages\". Google can find pages by following links without one, but a new site with few links from elsewhere gets discovered slowly.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Open `https://yourdomain.com/sitemap.xml` and check that a list appears.",
            "Check that the address is submitted under Search Console > Indexing > Sitemaps.",
            "If Bing matters to you, submit the same address in Bing Webmaster Tools.",
          ],
        },
      ],
    },
    {
      heading: "5. Does the \"main address\" tag point somewhere odd? (canonical)",
      blocks: [
        {
          type: "p",
          text: "canonical is a tag that says \"the main address for this page is here\". It tells search engines which URL to use when the same content opens at several addresses. If every page names the homepage as its main address, or points at a staging server, Google won't index the page you actually care about.",
        },
        {
          type: "table",
          head: ["Situation", "Symptom", "Fix to request"],
          rows: [
            ["Every page's canonical is the homepage", "Only the homepage is indexed; the rest are marked duplicates", "Point each page to its own URL"],
            ["Canonical points to a staging domain", "Zero indexed; Search Console says another page is canonical", "Check deployment settings"],
            ["Mixed http/https or www/non-www", "One page split across several URLs", "Redirect to one URL and align canonicals"],
          ],
        },
        {
          type: "p",
          text: "Details in [the canonical tag](/en/blog/canonical-tag).",
        },
      ],
    },
    {
      heading: "6. Read the reasons Search Console gives",
      blocks: [
        {
          type: "p",
          text: "Search Console > Indexing > Pages groups non-indexed URLs by reason. If none of the settings above are the problem, you'll usually see one of these two.",
        },
        {
          type: "table",
          head: ["Status", "Meaning", "What to do"],
          rows: [
            ["Discovered – currently not indexed", "Google knows the URL but hasn't visited yet", "Add links to it from inside and outside the site, then wait"],
            ["Crawled – currently not indexed", "Google read it and judged it not worth indexing", "Strengthen the content; consolidate duplicate or thin pages"],
          ],
        },
        {
          type: "p",
          text: "After a fix, **Request indexing** in URL Inspection can speed up a revisit. It doesn't guarantee indexing, but it helps the change get picked up sooner.",
        },
      ],
    },
    {
      heading: "7. Content and links: the two that take time",
      blocks: [
        {
          type: "p",
          text: "If every setting is correct and pages still aren't indexed, Google doesn't see enough reason to list them. Pages with little to read, or pages nearly identical to others, are the usual examples. This is where marketers and PMs can contribute the most.",
        },
        {
          type: "list",
          items: [
            "Give each page content that's only found there, and write a distinct [title and description](/en/blog/title-description) for each.",
            "Ask for pages that don't need to be in search (internal search results, empty lists, login screens) to be set to noindex.",
            "Get links from places people actually click: press releases, partner pages, community posts. External links are a fast way for Google to discover a new site.",
          ],
        },
      ],
    },
    {
      heading: "The request to send your developer",
      blocks: [
        {
          type: "list",
          items: [
            "Please confirm robots.txt doesn't block Googlebot.",
            "Please confirm public pages have no noindex in the HTML or the response headers.",
            "Please confirm sitemap.xml exists and is submitted in Search Console.",
            "Please confirm each page's canonical points to its own public URL.",
            "Please share the top \"not indexed\" reasons from the Search Console pages report.",
          ],
        },
        {
          type: "callout",
          label: "Sample request",
          text: "“Our site isn't showing up on Google and we're trying to find out why. Could you check the five items above, fix anything that's wrong, and then request indexing in Search Console?”",
        },
        {
          type: "p",
          text: "META_SCAN checks robots.txt, the sitemap, canonical and noindex for a URL in one pass. To run the audit with your own AI assistant, copy the indexing audit prompt (the Prompts page in the top menu). Once you're on Google, the next step is covered in [SEO vs AEO vs GEO](/en/blog/seo-aeo-geo).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How long after launch until we show up on Google?",
      a: "There's no fixed timeline. It's usually days to weeks, and longer for a new domain with no external links. Submitting a sitemap in Search Console and requesting indexing via URL Inspection can speed up discovery.",
    },
    {
      q: "No site: results. Does that mean we're penalized?",
      a: "Not necessarily; it's more likely Google hasn't visited yet. Use URL Inspection for the exact status. Manual actions, if any, are listed under Security & Manual Actions in Search Console.",
    },
    {
      q: "We show up on Google but not on Bing.",
      a: "Bing needs its own registration. Add the site in Bing Webmaster Tools (you can import from Search Console) and submit your sitemap. Some AI tools, ChatGPT search among them, also use external search results, so Bing is worth setting up.",
    },
  ],
  related: ["robots-txt", "noindex-check", "sitemap-xml", "canonical-tag"],
  references: [
    {
      title: "Google Search Central: How Google Search works",
      url: "https://developers.google.com/search/docs/fundamentals/how-search-works",
    },
    {
      title: "Google Search Central: Block indexing with noindex",
      url: "https://developers.google.com/search/docs/crawling-indexing/block-indexing",
    },
    {
      title: "Google Search Central: Build and submit a sitemap",
      url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap",
    },
    {
      title: "Google Search Central: Consolidate duplicate URLs",
      url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
    },
    {
      title: "Search Console Help: Page indexing report",
      url: "https://support.google.com/webmasters/answer/7440203",
    },
  ],
};
