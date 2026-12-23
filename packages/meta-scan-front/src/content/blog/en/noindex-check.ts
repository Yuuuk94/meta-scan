import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "noindex-check",
  lang: "en",
  title: "Page Vanished from Google? Check for noindex",
  description:
    "If a page still loads but has disappeared from Google, suspect noindex first. What it is, how to check without a developer, common causes, and what to ask for.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "indexing",
  summary: [
    "noindex is a hidden marker on a page that says \"don't show this page in search results\". When Google finds it, it drops the page from results, even if the page was already ranking.",
    "Visitors never see it, so the symptom is a site that works perfectly while search traffic quietly falls. The marker can live in two places, and you need to check both.",
  ],
  sections: [
    {
      heading: "What noindex costs the business",
      blocks: [
        {
          type: "p",
          text: "To appear in search, a page has to be in Google's search database. Adding it there is called indexing, and noindex literally means \"don't index this\". Used on purpose it's a useful tool. Added by mistake, it can take a product page or your brand's home page out of search entirely.",
        },
        {
          type: "p",
          text: "A page missing from Google is also unlikely to surface as a source in AI services that draw on search results. You can end up paying to drive traffic to a landing page that organic search simply can't see. If traffic dropped sharply right after a redesign or migration, check noindex together with [robots.txt](/en/blog/robots-txt) first.",
        },
        {
          type: "callout",
          label: "Key point",
          text: "noindex means 'don't show this in results'; a robots.txt block means 'don't come in'. For pages you want out of search, use noindex and do not block them in robots.txt, or Google can't read the marker.",
        },
      ],
    },
    {
      heading: "The two places noindex hides",
      blocks: [
        {
          type: "table",
          head: ["Location", "What it looks like", "How to check"],
          rows: [
            ["Inside the page code (meta tag)", "`<meta name=\"robots\" content=\"noindex\">`", "Right-click > View page source > search for `noindex`"],
            ["In the server's response details (HTTP header)", "`X-Robots-Tag: noindex`", "Not visible in page source. Use Search Console URL Inspection or ask a developer"],
          ],
        },
        {
          type: "p",
          text: "The meta tag sits in the invisible information block at the top of the page code. It sometimes names a specific search engine, such as `googlebot` instead of `robots`, so search the source for the word `noindex` rather than `robots`.",
        },
        {
          type: "p",
          text: "An HTTP header is extra information the server attaches when it sends a page. Because headers also work on files without page code, like PDFs and images, they're often set globally in the server or CDN (a service that delivers content quickly worldwide). That makes it easy to apply noindex to the whole site without meaning to.",
        },
      ],
    },
    {
      heading: "How to check without a developer",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Open the page in your browser, choose View page source, and search for `noindex`. If it's there, you've found the cause.",
            "If not, paste the address into URL Inspection at the top of Google Search Console (Google's free tool that shows how Google sees your site). If 'Indexing allowed?' says 'No: noindex detected', the marker is likely in the header.",
            "Click 'Test live URL' on the same screen to see what Google sees right now. This also catches cases where noindex is added while the page is being rendered.",
            "For the whole site, open the Pages report and look at \"Excluded by 'noindex' tag\" to see how many pages are affected.",
          ],
        },
        {
          type: "p",
          text: "When you scan an address with META_SCAN, it tells you right away whether the robots meta tag in the page code contains noindex. It doesn't check response headers yet, so if the meta tag is clean but the page is still missing, continue with Search Console's URL Inspection.",
        },
      ],
    },
    {
      heading: "Common ways it gets added by mistake",
      blocks: [
        { type: "h3", text: "WordPress's 'discourage search engines' option" },
        {
          type: "p",
          text: "If Settings > Reading > \"Discourage search engines from indexing this site\" is checked, every page gets noindex. It's often switched on while the site is being built and forgotten at launch.",
        },
        { type: "h3", text: "Test settings leaking into production" },
        {
          type: "p",
          text: "If the setup turns noindex on to keep the test site out of search, one wrong setting at deploy time takes the entire live site out with it.",
        },
        { type: "h3", text: "Hosting preview addresses" },
        {
          type: "p",
          text: "Hosts such as Vercel automatically add `X-Robots-Tag: noindex` to preview deployments. That's intended, but if your live domain is attached to a preview deployment, the live site gets noindex too.",
        },
        { type: "h3", text: "A parent setting spreading to child pages" },
        {
          type: "p",
          text: "In frameworks like Next.js, settings on a shared layout carry down to every page under it. Adding noindex to the layout to hide one page hides the whole section.",
        },
      ],
    },
    {
      heading: "Pages that should have noindex on purpose",
      blocks: [
        {
          type: "p",
          text: "noindex isn't always a problem. Keeping pages with no search value out of results helps search engines focus on your useful pages.",
        },
        {
          type: "list",
          items: [
            "Login, sign-up, and password reset screens",
            "Tool screens that only mean something after input (META_SCAN's scan progress and result screens are an example)",
            "Personal screens such as order confirmation or the shopping cart",
            "Tag or category lists with almost no content",
          ],
        },
        {
          type: "p",
          text: "Leave these out of your [sitemap.xml](/en/blog/sitemap-xml) too, so the signals don't conflict. If the issue is the same content at several addresses, choosing a main address with a [canonical tag](/en/blog/canonical-tag) is the better fit than noindex.",
        },
      ],
    },
    {
      heading: "What to ask your developer, and what to do after removal",
      blocks: [
        {
          type: "list",
          items: [
            "Please confirm there's no noindex in the meta tags or response headers of our key live pages (home, product/service, blog).",
            "Is our setup built so the test-environment noindex can't reach production? Is a noindex check on the deploy checklist?",
            "Please confirm our live domain points to the production deployment on our host.",
            "Please confirm no shared layout has a noindex setting.",
            "Please share the list of pages we've set to noindex on purpose.",
          ],
        },
        {
          type: "p",
          text: "Once noindex is removed, use 'Request indexing' in Search Console's URL Inspection to ask Google to revisit. Requesting a few key pages is enough; the rest follow via the sitemap and links. Then watch the noindex exclusion count in the Pages report shrink over days to weeks. To polish the request or hand the audit to an AI assistant, use the copy-ready AI prompts (Prompts in the top menu, `/en/prompts`). To rule out other causes, continue with [why your site isn't on Google](/en/blog/site-not-on-google).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Will the page come back right after I remove noindex?",
      a: "Only after Google revisits it. A Request indexing is usually processed within a few days, but if the whole site was dropped, recovery can take weeks.",
    },
    {
      q: "What's the difference between noindex and nofollow?",
      a: "noindex means 'don't put this page in results'; nofollow means 'don't follow the links on this page'. They're independent, so use only what you need.",
    },
    {
      q: "Isn't blocking in robots.txt and adding noindex twice as safe?",
      a: "It's the opposite. If robots.txt blocks the page, Google can't read it, so it never sees the noindex. Pages with outside links may then stay in results as a bare address with no description.",
    },
    {
      q: "Do Bing and other search engines respect noindex?",
      a: "Yes. Major search engines, including Bing and Naver, support the robots meta tag's noindex. Each has its own webmaster tool where you can check what it sees.",
    },
  ],
  related: ["site-not-on-google", "robots-txt", "canonical-tag"],
  references: [
    {
      title: "Google Search Central: Block search indexing with noindex",
      url: "https://developers.google.com/search/docs/crawling-indexing/block-indexing",
    },
    {
      title: "Google Search Central: Robots meta tag, data-nosnippet, and X-Robots-Tag specifications",
      url: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag",
    },
    {
      title: "Search Console Help: URL Inspection tool",
      url: "https://support.google.com/webmasters/answer/9012289",
    },
    { title: "Vercel Docs: Environments", url: "https://vercel.com/docs/deployments/environments" },
  ],
};
