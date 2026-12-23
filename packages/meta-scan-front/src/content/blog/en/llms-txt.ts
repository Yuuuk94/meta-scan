import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "llms-txt",
  lang: "en",
  title: "What Is llms.txt? How to Make One, What to Expect",
  description:
    "llms.txt introduces your site's key pages to AI. What it is, whether it boosts visibility in AI answers, and how to request one from your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "aiSignals",
  summary: [
    "llms.txt is a short text file placed at `/llms.txt` on your site. It's a **welcome note** for AI: \"here's what this site is, and here are the pages that matter\". Jeremy Howard of Answer.AI proposed it in September 2024.",
    "It's cheap to make and there's no downside. But it isn't an official standard yet, and few major AI search services have said publicly that they use it for visibility or citations. It's more accurate to treat it as a nice-to-have supporting signal than as a trick for boosting AI visibility.",
  ],
  sections: [
    {
      heading: "llms.txt in plain words",
      blocks: [
        {
          type: "p",
          text: "Web pages carry a lot that has nothing to do with the content: menus, banners, ads, the code that draws the screen. An AI can only take in so much text at once when it writes an answer, so reading a whole site as-is is inefficient.",
        },
        {
          type: "p",
          text: "The idea behind llms.txt is simple. Alongside the pages people see, keep one file with a short introduction and a list of key pages, written so AI can read it easily. Think of the welcome brochure at a reception desk. The LLM in the name stands for large language model, the technology behind AI tools like ChatGPT and Claude.",
        },
        {
          type: "callout",
          label: "Common confusion",
          text: "llms.txt doesn't block or allow AI. Access control is robots.txt's job; llms.txt only introduces. For allowing or blocking AI crawlers, see [the AI crawler guide](/en/blog/ai-crawlers).",
        },
      ],
    },
    {
      heading: "What it looks like: a fixed order",
      blocks: [
        {
          type: "p",
          text: "The format proposed at llmstxt.org follows the order below. It's written in Markdown, a simple text notation: `#` is a main heading, `>` is a summary line, `-` is a list item. That's enough to read it.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "`# Site name` (main heading, required)",
            "`> One- or two-sentence summary` (what the site is)",
            "Optional paragraphs with more detail",
            "Lists under `## Group name` in the form `- [Page title](URL): one-line description`",
            "An `## Optional` group: pages that can be skipped when space is short",
          ],
        },
        {
          type: "code",
          text: "# META_SCAN.BIZ\n\n> Free SEO/AEO/GEO checker. Check meta tags, robots.txt,\n> sitemaps, structured data, AI signals and Lighthouse scores from one URL.\n\n## Tool\n\n- [META_SCAN.BIZ](https://meta-scan.biz/en): checker home\n\n## Blog\n\n- [How to check robots.txt](https://meta-scan.biz/en/blog/robots-txt): syntax and common mistakes\n\n## Optional\n\n- [Terms of service](https://meta-scan.biz/en/terms)",
        },
      ],
    },
    {
      heading: "Your part as a marketer or PM: choosing what goes in",
      blocks: [
        {
          type: "p",
          text: "Uploading the file is a developer's job, but **deciding what goes in** belongs to whoever knows the business best. The exercise itself is a chance to settle which pages on the site matter most.",
        },
        {
          type: "list",
          items: [
            "**A one- or two-sentence summary**: explain your company or product to someone who's never heard of it. Keep the wording consistent with your homepage and about page.",
            "**10 to 30 key pages**: product, pricing, FAQ, about, flagship guides: the pages customers actually look for. Listing everything defeats the purpose.",
            "**A line per page**: say what's on each page so an AI can judge which one to read.",
            "**What to leave out**: login, cart and internal search results don't belong.",
          ],
        },
      ],
    },
    {
      heading: "Common mistakes",
      blocks: [
        {
          type: "table",
          head: ["Mistake", "Problem", "Fix"],
          rows: [
            ["`/llms.txt` shows the homepage", "Looks like the file exists, but it doesn't", "Open it in a browser and check you see plain text only"],
            ["Every page listed", "The summary loses its point", "Trim to 10–30 key pages"],
            ["No link descriptions", "The AI can't tell which page to read", "Add a one-line `: description` to each"],
            ["Stale content", "Points to pages that no longer exist", "Generate it automatically at deploy, like a sitemap"],
          ],
        },
        {
          type: "callout",
          label: "META_SCAN's own slip",
          text: "When META_SCAN first launched, visiting `/llms.txt` showed the home screen instead of a file. There was no file, and the site answered every address with the homepage. After you add one, always open it directly in the address bar.",
        },
      ],
    },
    {
      heading: "How much to expect",
      blocks: [
        {
          type: "p",
          text: "To be candid, evidence that llms.txt increases [AI search citations](/en/blog/ai-search-citation) is still thin. Google says you don't need any special AI text files or markup to appear in AI features such as AI Overviews.",
        },
        {
          type: "p",
          text: "There are still reasons to make one. Some tools that read site documentation directly, such as developer tools and AI agents, make use of it, and it costs almost nothing. Above all, the process of picking your key pages helps your SEO and content strategy anyway.",
        },
        {
          type: "p",
          text: "Other things matter more for AI answer visibility: not blocking AI search crawlers in [robots.txt](/en/blog/robots-txt), keeping content in the page itself, paragraphs and FAQs that answer questions directly, and structured data. The overall priorities are in [SEO vs AEO vs GEO](/en/blog/seo-aeo-geo).",
        },
      ],
    },
    {
      heading: "Requesting it from your developer",
      blocks: [
        {
          type: "list",
          items: [
            "Please create `/llms.txt` at the site root, using the attached summary and key-page list as its content.",
            "Please confirm it opens as a text file (content-type `text/plain`), not the homepage.",
            "If we add pages often, please generate it automatically at deploy, like the sitemap.",
          ],
        },
        {
          type: "callout",
          label: "Sample request",
          text: "“We'd like to add an llms.txt so AI tools can understand our site quickly. The content is in the attached doc. Could you publish it as a plain text file at the root, and ideally have it regenerate on each deploy?”",
        },
        {
          type: "p",
          text: "META_SCAN's AI signals card checks the items with a more direct effect on AI answers: whether AI crawlers are blocked, structured data and FAQs. To also confirm your llms.txt opens correctly, copy the AI audit prompt (the Prompts page in the top menu) into your usual AI assistant; it checks llms.txt and your AI crawler settings in one pass.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Without llms.txt, will I be left out of AI search?",
      a: "No. Most AI search builds answers by reading ordinary web pages. llms.txt is a supporting signal that may help; there's no evidence of a penalty for not having one.",
    },
    {
      q: "How is it different from robots.txt?",
      a: "robots.txt is a rules file telling crawlers what they may access; llms.txt is a document that summarizes your site for AI. llms.txt can't block anything.",
    },
    {
      q: "What is llms-full.txt?",
      a: "A variant that bundles the full text of key documents into one file instead of linking to them. It's mostly used by developer-tool sites with heavy documentation. For a typical company or product site, llms.txt alone is enough.",
    },
  ],
  related: ["robots-txt", "seo-aeo-geo", "ai-search-citation"],
  references: [
    { title: "llmstxt.org: The /llms.txt file (original proposal)", url: "https://llmstxt.org/" },
    {
      title: "Google Search Central: AI features and your website",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
  ],
};
