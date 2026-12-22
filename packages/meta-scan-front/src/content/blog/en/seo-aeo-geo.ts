import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "seo-aeo-geo",
  lang: "en",
  title: "SEO vs AEO vs GEO: A Guide for Marketers and PMs",
  description:
    "How your brand shows up in Google and in ChatGPT, Perplexity and AI Overviews answers: SEO, AEO and GEO in plain words, plus a developer checklist.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "basics",
  summary: [
    "**SEO** (search engine optimization) is about getting your pages listed in Google and Bing results. **AEO** (answer engine optimization) and **GEO** (generative engine optimization) are about getting your brand mentioned and your pages cited inside **tools that write the answer for you**: ChatGPT, Perplexity, Google AI Overviews.",
    "They aren't three separate projects; they stack. AI answer tools still read web pages and lean on search indexes, so if your SEO basics are broken, effort spent on AEO and GEO has little to stand on.",
    "This guide explains the three terms in plain language and splits the work into what marketers and PMs can check themselves and what to ask a developer for.",
  ],
  sections: [
    {
      heading: "Why these three terms matter now",
      blocks: [
        {
          type: "p",
          text: "It used to be enough to ask whether you were on the first page of results. Now some customers skip the search box, ask ChatGPT or Perplexity \"what's the best tool for X\" or \"how is A different from B\", read the generated answer and stop there. Google itself often shows an AI-written summary, AI Overviews, above the regular results.",
        },
        {
          type: "p",
          text: "So marketers and PMs now have two questions instead of one. First: do our pages show up in search results? Second: when an AI writes an answer, does it mention our brand and link to our page as a source? The first is SEO territory; the second is where AEO and GEO come in.",
        },
        {
          type: "callout",
          label: "In one line",
          text: "SEO is about being in the list; AEO and GEO are about being in the answer. Both start in the same place: search engines and AI tools must be able to read your pages.",
        },
      ],
    },
    {
      heading: "The three, side by side",
      blocks: [
        {
          type: "table",
          head: ["Term", "Goal", "Where it shows", "The question to ask"],
          rows: [
            ["SEO", "Rank and earn clicks in search", "Google and Bing result lists", "Can search engines find and understand our pages?"],
            ["AEO", "Be picked as the answer to a question", "Featured snippets, AI answers, voice assistants", "Does our page answer the question directly?"],
            ["GEO", "Be mentioned or cited in generative AI answers", "ChatGPT, Perplexity, Google AI Overviews", "Would an AI trust our content enough to cite it?"],
          ],
        },
        {
          type: "p",
          text: "Two terms come up constantly. A **crawler** is a program that search engines and AI companies use to visit web pages automatically and fetch their content. The **index** is the huge store of fetched pages that a search engine can actually draw results from. A page that isn't in the index can't appear in search results, and it rarely shows up in AI answers either.",
        },
        {
          type: "p",
          text: "AEO and GEO overlap so much that people use them interchangeably. A workable distinction: AEO leans toward \"does the page answer the question in a clean Q&A shape\", GEO toward \"would a generative AI choose us over the other sources it read\".",
        },
      ],
    },
    {
      heading: "SEO: still the foundation",
      blocks: [
        {
          type: "p",
          text: "Google says there are no extra requirements to appear in AI features like AI Overviews; the same SEO fundamentals that apply to regular search apply there. Other AI search tools run their own crawlers or rely on search indexes. If search engines can't read a page, AI tools usually can't either.",
        },
        {
          type: "list",
          items: [
            "**Crawling**: does the site's rules file (robots.txt) block search engines?",
            "**Indexing**: is a \"don't put this in search\" tag ([noindex](/en/blog/noindex-check)) on a page by mistake? Is there a sitemap, the file that lists your pages?",
            "**Understanding**: does every page have its own title and description?",
            "**Experience**: does it work on mobile and load reasonably fast?",
          ],
        },
        {
          type: "p",
          text: "If you don't appear in search at all, fix that before talking about AEO or GEO. Start with [7 things to check when your site isn't on Google](/en/blog/site-not-on-google).",
        },
      ],
    },
    {
      heading: "AEO and GEO: be the answer, and look trustworthy",
      blocks: [
        {
          type: "p",
          text: "People ask AI tools full questions. The AI pulls the relevant parts from several pages, summarizes them and attaches the pages it relied on as sources. Pages that are easy to pick share a few traits.",
        },
        {
          type: "list",
          items: [
            "**The conclusion comes first**: the opening two or three sentences answer the question.",
            "**Content is split by question**: the questions customers actually ask become subheadings and FAQ entries.",
            "**It's specific**: real prices, conditions and figures instead of \"competitive pricing\".",
            "**Who, when and based on what is visible**: an author, publish and update dates, links to official sources.",
            "**AI search crawlers aren't blocked**: crawlers such as OpenAI's OAI-SearchBot and Perplexity's PerplexityBot can get in.",
          ],
        },
        {
          type: "p",
          text: "How AI tools choose sources, and how to check whether you're being cited, is covered step by step in [how to get cited by AI search](/en/blog/ai-search-citation). There's also an AI-oriented guide file, [llms.txt](/en/blog/llms-txt), but its effect isn't proven yet, so handle the five points above first.",
        },
      ],
    },
    {
      heading: "What you can check yourself",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Type `site:yourdomain.com` into Google to see roughly how many of your pages are in the index.",
            "Pick three to five questions your customers would really ask. Put the same questions to ChatGPT, Perplexity and Google, and note whether your brand is mentioned and whether your pages appear among the sources.",
            "If a competitor gets mentioned, open the cited page and compare it with yours: where the answer sits, how specific it is, whether the author is shown.",
            "Run your key pages through META_SCAN and see which basic SEO, indexing and AI signal checks pass, warn or fail.",
          ],
        },
        {
          type: "p",
          text: "If you'd rather have your usual AI assistant run the audit, paste one of the copy-ready AI audit prompts (the Prompts page in the top menu). Swap in your page URL and you get a checklist across SEO, AEO and GEO.",
        },
      ],
    },
    {
      heading: "A checklist to hand to your developer",
      blocks: [
        {
          type: "p",
          text: "You can forward this list as is. Being explicit about what you need checked saves a round of back-and-forth.",
        },
        {
          type: "list",
          items: [
            "Please confirm robots.txt doesn't block Googlebot or the AI search crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot).",
            "Please confirm no public page carries noindex by mistake, and that sitemap.xml exists and is submitted in Search Console.",
            "Please confirm every page has its own title and meta description.",
            "Please confirm the main content is in the HTML without running JavaScript (server rendering or static generation).",
            "Please look into adding structured data (JSON-LD) such as Organization and Article.",
          ],
        },
        {
          type: "callout",
          label: "Sample request",
          text: "“We want to check that our site is readable by Google Search and by AI answer tools (ChatGPT, Perplexity, AI Overviews). Could you tell us the current status of the five items above, and for anything that's blocked, roughly how much work the fix would take?”",
        },
      ],
    },
  ],
  faq: [
    {
      q: "If our SEO is good, do we need to do anything for AEO or GEO?",
      a: "The basics overlap heavily but aren't identical. Answer-first page structure, trust signals like authors and sources, and whether AI search crawlers are allowed all need separate attention.",
    },
    {
      q: "How do we know if AI answers mention our brand?",
      a: "The simplest way is to ask ChatGPT or Perplexity the questions your customers would ask and look at the source links. You can also look in your analytics for visits referred by chatgpt.com or perplexity.ai.",
    },
    {
      q: "Is GEO just a buzzword?",
      a: "The label is new, the problem is real. As more people get answers directly, being inside the AI answer matters alongside search rankings. There's no secret trick, though: it starts from a site that can be read and content that answers clearly.",
    },
  ],
  related: ["site-not-on-google", "llms-txt", "og-tags-preview"],
  references: [
    {
      title: "Google Search Central: SEO Starter Guide",
      url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    },
    {
      title: "Google Search Central: AI features and your website",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    {
      title: "Google Search Central: Creating helpful, reliable, people-first content",
      url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    },
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
  ],
};
