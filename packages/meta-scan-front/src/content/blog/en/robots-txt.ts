import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "robots-txt",
  lang: "en",
  title: "robots.txt: Don't Let One Line Hide Your Site",
  description:
    "One wrong robots.txt line can pull your site out of Google and AI answers. How to check it yourself, five common accidents, and what to ask your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "indexing",
  summary: [
    "robots.txt is a short public notice at `yourdomain.com/robots.txt`. It tells the automated programs that read websites for search engines and AI services (called crawlers) which parts of your site they may visit and which they should stay out of.",
    "One wrong line in it can quietly remove a campaign landing page, a product section, or the whole site from Google and from AI answers. You don't need to learn the syntax; you need to know what to look for and what to ask your developer.",
  ],
  sections: [
    {
      heading: "Why marketers and PMs should care",
      blocks: [
        {
          type: "p",
          text: "Search engines and AI assistants don't read the web by hand. Their crawlers visit pages automatically, and before visiting a site they check robots.txt first. Any path blocked there is skipped. A page that can't be read rarely shows up properly in search results, and it is far less likely to be cited as a source in an AI answer.",
        },
        {
          type: "p",
          text: "The tricky part is that this file is usually set up during development, and changing it changes nothing you can see on screen. The site loads fine, and nobody notices until traffic drops weeks later. Opening the file yourself right after a launch or redesign, and again whenever traffic falls for no obvious reason, is the cheapest insurance you can buy.",
        },
        {
          type: "callout",
          label: "Key point",
          text: "robots.txt is a 'do not enter' sign. Keeping a page out of search results is a different instruction, called noindex. Mixing up the two is where most accidents start.",
        },
      ],
    },
    {
      heading: "Check it yourself in three minutes",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Type `yourdomain.com/robots.txt` into your browser. If you see a few lines of text, the file exists. If you get a 'not found' (404) page, there is no file, and Google will crawl everything.",
            "Look for `Disallow: /` (a single slash) under `User-agent: *`. Together they mean 'every crawler, stay out of the entire site'. If you see that on your live site, tell your developer right away.",
            "In Google Search Console (Google's free tool that shows how Google sees your site), open Settings > robots.txt report to see the version Google last fetched and any errors.",
            "To check one specific page, paste its address into URL Inspection at the top of Search Console and look at 'Crawl allowed?'.",
          ],
        },
        {
          type: "p",
          text: "When you scan an address with META_SCAN, robots.txt is the first thing it reads, and it tells you immediately if that page is blocked. You get a plain allowed-or-blocked answer without having to interpret the file yourself.",
        },
      ],
    },
    {
      heading: "Five accidents that actually happen",
      blocks: [
        { type: "h3", text: "1. A development block ships to production" },
        {
          type: "p",
          text: "Teams add `Disallow: /` so a test site stays out of search, and the same file goes live at launch. If traffic collapses right after a redesign, this is the first thing to rule out.",
        },
        { type: "h3", text: "2. Using robots.txt to hide pages from search" },
        {
          type: "p",
          text: "A page blocked by robots.txt can still appear in results as a bare link with no description if other sites link to it. Google can't read the page, so it never sees a request to drop it. To keep a page out of results reliably, leave it open in robots.txt and add noindex instead. The difference is covered in [how to check for an accidental noindex](/en/blog/noindex-check).",
        },
        { type: "h3", text: "3. Blocking design and script files" },
        {
          type: "p",
          text: "If the folders holding your styling and scripts (CSS and JavaScript) are blocked, Google can't render the page the way a visitor sees it. It may conclude the page is empty or broken on mobile.",
        },
        { type: "h3", text: "4. One slash changes the scope" },
        {
          type: "p",
          text: "`Disallow: /event` blocks not only the `/event/` folder but every address that starts with those letters, such as `/event-2026` or `/events`. It is worth confirming with your developer that only the intended folder is blocked. Paths are also case-sensitive.",
        },
        { type: "h3", text: "5. The file returns a server error" },
        {
          type: "p",
          text: "A missing robots.txt (404) is fine. A server error (5xx) is not: Google may pause crawling the whole site until the file loads again. A file that exists but fails is more dangerous than no file at all.",
        },
      ],
    },
    {
      heading: "Want to appear in AI answers? Check the AI crawlers",
      blocks: [
        {
          type: "p",
          text: "AI companies run their own named crawlers, and most state in their official docs that they respect robots.txt. The important detail: one company often runs separate crawlers for **model training** and for **search and answers**. If you don't want your content used for training but do want to be cited in answers, you have to treat them separately.",
        },
        {
          type: "table",
          head: ["Crawler", "Company", "Purpose"],
          rows: [
            ["GPTBot", "OpenAI", "Collecting data for model training"],
            ["OAI-SearchBot", "OpenAI", "Appearing in ChatGPT search results"],
            ["ClaudeBot", "Anthropic", "Collecting data for model training"],
            ["PerplexityBot", "Perplexity", "Appearing in Perplexity search results"],
            ["Google-Extended", "Google", "Controls use for Gemini training (no effect on Google Search)"],
          ],
        },
        {
          type: "code",
          text: "# Example: block training, allow search and answers\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: OAI-SearchBot\nAllow: /",
        },
        {
          type: "p",
          text: "Crawler names and policies change, so check each company's official documentation before deciding. See [our AI crawler guide](/en/blog/ai-crawlers) for how they differ and [getting cited by AI search](/en/blog/ai-search-citation) for what makes a page quotable.",
        },
      ],
    },
    {
      heading: "What to ask your developer",
      blocks: [
        {
          type: "p",
          text: "Copy the list below into your request. Ask for the current robots.txt contents along with the yes/no answers, so you have something to compare against next time.",
        },
        {
          type: "list",
          items: [
            "Please confirm the live robots.txt has no `Disallow: /` under `User-agent: *`.",
            "Are the robots.txt files for test and live environments separate, and is the live version actually deployed?",
            "Please confirm CSS, JavaScript, and image folders are not blocked.",
            "Does robots.txt load normally (status 200) without server errors?",
            "Is there a `Sitemap: https://yourdomain.com/sitemap.xml` line at the bottom?",
            "Which AI crawlers (OAI-SearchBot, PerplexityBot, etc.) are allowed or blocked, and does that match our policy?",
          ],
        },
        {
          type: "p",
          text: "If you'd like to tailor the wording, the copy-ready AI prompts page (Prompts in the top menu, `/en/prompts`) has audit prompts you can paste straight into an AI assistant. If a page doesn't show up in search at all, work through [why your site isn't on Google](/en/blog/site-not-on-google) step by step.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Is it a problem if I don't have a robots.txt?",
      a: "No. Without one (404), Google assumes there are no restrictions and crawls everything. It is still worth having one, if only to point crawlers to your sitemap.",
    },
    {
      q: "I fixed robots.txt. When does it take effect?",
      a: "Google generally caches robots.txt for about a day. If it's urgent, you can request a refetch from the robots.txt report in Search Console.",
    },
    {
      q: "I only want to remove one page from search.",
      a: "Add noindex to that page and do not block it in robots.txt. Google has to be able to read the page to see the noindex.",
    },
    {
      q: "What happens if I block every AI crawler?",
      a: "If you also block the search and answer crawlers, those AI services can't read your pages directly, which makes it less likely they'll cite you. Decide on training crawlers and answer crawlers separately.",
    },
  ],
  related: ["site-not-on-google", "llms-txt", "ai-crawlers"],
  references: [
    {
      title: "Google Search Central: Introduction to robots.txt",
      url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
    },
    {
      title: "Google Search Central: Create and submit a robots.txt file",
      url: "https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt",
    },
    {
      title: "Google Search Central: How Google interprets the robots.txt specification",
      url: "https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt",
    },
    { title: "RFC 9309: Robots Exclusion Protocol", url: "https://www.rfc-editor.org/rfc/rfc9309" },
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
  ],
};
