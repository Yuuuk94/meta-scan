import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "ai-search-citation",
  lang: "en",
  title: "How to Get Your Site Cited by ChatGPT and AI Search",
  description:
    "What it takes for ChatGPT, Perplexity and Google AI Overviews to mention your brand and cite your pages, with a checklist for your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "aiSignals",
  isHub: true,
  summary: [
    "For AI search to cite your site, two things must be true. First, it has to be **readable**: the AI company's fetching programs can get in, and the content is in the page itself. Second, there has to be **a reason to pick you**: paragraphs that answer the question directly, sources, and a visible author.",
    "There's no magic tag. Google says no special markup or files are needed to appear in AI Overviews, and other AI search tools also build answers by reading ordinary web pages. Covering the basics without gaps is the most reliable approach.",
  ],
  sections: [
    {
      heading: "How AI search picks its sources",
      blocks: [
        {
          type: "p",
          text: "AI search tools work in broadly the same way. When someone asks a question, the tool finds relevant pages, reads them, writes a summarized answer and attaches the pages it relied on as source links. It finds pages in one of two ways: its own **crawler** (a program that visits pages automatically and fetches their content), or a search engine's **index** (the stored catalog of pages that Google or Bing draw results from).",
        },
        {
          type: "table",
          head: ["Service", "How it gets pages", "What to check"],
          rows: [
            ["Google AI Overviews / AI Mode", "Google's search index", "Are you indexed on Google, and are search snippets allowed?"],
            ["ChatGPT search", "OAI-SearchBot crawling plus third-party search results", "Is OAI-SearchBot allowed? Are you indexed on Bing too?"],
            ["Perplexity", "PerplexityBot crawling", "Is PerplexityBot allowed?"],
            ["Claude web search", "Claude-SearchBot and others", "Are Anthropic's search crawlers allowed?"],
          ],
        },
        {
          type: "p",
          text: "The common thread is clear. You only become a candidate if crawlers can get in and you're in a search index. Only then does the question become \"is this page a good answer?\". The four steps below follow that order.",
        },
      ],
    },
    {
      heading: "Step 1: Make your pages readable to AI",
      blocks: [
        {
          type: "list",
          items: [
            "**Allow AI search crawlers**: check that robots.txt, your site's access rules file, doesn't block OAI-SearchBot, PerplexityBot or Claude-SearchBot. These are separate from AI training crawlers (GPTBot, ClaudeBot), so you can block training and still appear in search. Details in [allowing or blocking AI crawlers](/en/blog/ai-crawlers).",
            "**Check your security service**: sometimes robots.txt is open but the bot-blocking feature of a CDN like Cloudflare (a service in front of your site that handles speed and security) blocks AI crawlers anyway.",
            "**Keep content in the page itself**: if the text only appears after a script (JavaScript) runs in the browser, some crawlers see an empty page.",
            "**Allow snippets**: if a page tells Google not to show any excerpt (`nosnippet`), Google won't use it as a source for AI Overviews.",
          ],
        },
        {
          type: "callout",
          label: "An easy check",
          text: "Run a URL through META_SCAN to see whether AI crawlers are blocked and how much content exists before versus after JavaScript runs. If the page is nearly empty before JavaScript, that's your cue to ask a developer about server rendering.",
        },
      ],
    },
    {
      heading: "Step 2: Get into the search index",
      blocks: [
        {
          type: "p",
          text: "Much of AI search starts from regular search indexes, so a site with zero pages indexed on Google and Bing will rarely appear in AI answers. If you're not indexed yet, start with [7 things to check when your site isn't on Google](/en/blog/site-not-on-google).",
        },
        {
          type: "list",
          items: [
            "Submit your sitemap (the file listing your pages) in Google Search Console",
            "Register in Bing Webmaster Tools too (you can import from Search Console)",
            "Keep thin pages out of search so the site as a whole looks solid",
          ],
        },
      ],
    },
    {
      heading: "Step 3: Write paragraphs that are answers",
      blocks: [
        {
          type: "p",
          text: "This is where marketers and PMs make the biggest difference. AI tools lift the part of a page that fits the question and summarize it. An answer scattered through the middle of an article is hard to pick; one stated in the opening paragraph is easy.",
        },
        {
          type: "list",
          items: [
            "**Lead with the conclusion**: answer the question in the first two or three sentences.",
            "**Use questions as subheadings**: write the questions customers actually ask. Your sales and support teams' most frequent questions are a good starting list.",
            "**Be specific**: real plans and conditions instead of \"affordable pricing\", real delivery times instead of \"fast shipping\".",
            "**Use tables and lists**: comparisons and procedures are easier to lift from a table or numbered list than from prose.",
            "**Add an FAQ**: collect short questions the main text didn't cover at the end.",
          ],
        },
      ],
    },
    {
      heading: "Step 4: Look trustworthy",
      blocks: [
        {
          type: "p",
          text: "When several pages give the same answer, AI tools try to cite the more trustworthy one. The criteria are close to Google's guidance on helpful, reliable content.",
        },
        {
          type: "list",
          items: [
            "Who wrote it: author name, an about page, contact details",
            "What it's based on: links to official sources, sources for figures",
            "When it was written: publish and update dates",
            "Who you are: a consistent company and product name and description on every page",
          ],
        },
        {
          type: "p",
          text: "On the technical side, **structured data** adds this information in a machine-readable form. Think of it as labels on the page saying \"the author is X, published on this date, by this company\". It doesn't guarantee a citation, but it reduces misreadings. The basics are in [JSON-LD basics](/en/blog/json-ld-basics).",
        },
      ],
    },
    {
      heading: "Check whether you're cited, and what to ask your developer",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Ask ChatGPT search and Perplexity a few questions your customers would ask, and note whether your pages appear among the sources. Repeat with the same questions monthly to see changes.",
            "In an analytics tool like GA4, look for visits referred by `chatgpt.com` and `perplexity.ai`.",
            "In Google Search Console's performance report, AI Overviews impressions are counted together with regular search impressions.",
          ],
        },
        {
          type: "p",
          text: "Then send your developer the requests below. To run a first pass with your own AI assistant, copy the AI discoverability audit prompt (the Prompts page in the top menu).",
        },
        {
          type: "list",
          items: [
            "Please confirm OAI-SearchBot, PerplexityBot and Claude-SearchBot are allowed in robots.txt and in the CDN's bot-blocking settings.",
            "Please check server or CDN logs to see whether these crawlers actually visit, and whether they get blocked (403 errors).",
            "Please confirm the main content of key pages is in the HTML without JavaScript.",
            "Please confirm no snippet restrictions such as nosnippet are set.",
            "Please look into adding Organization and Article structured data.",
          ],
        },
        {
          type: "callout",
          label: "Sample request",
          text: "“We want our pages to appear as sources in AI search answers like ChatGPT and Perplexity. Could you tell us the current status of the five items above, and the scope of any fixes needed?”",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Does being cited by AI search bring more visitors?",
      a: "Some users click the source links, so it can lead to visits. Many users who already got their answer don't click, though, so track whether your brand is mentioned alongside visit counts.",
    },
    {
      q: "If I block GPTBot, will I disappear from ChatGPT search?",
      a: "OpenAI runs GPTBot (training) and OAI-SearchBot (search) separately. Block GPTBot and allow OAI-SearchBot, and your content won't be used for training but can still appear in search results.",
    },
    {
      q: "Do I need to write separate content for AI search?",
      a: "No. Content with a clear conclusion and sources that reads well for people is good content for AI too. Repeating keywords or hiding text just for AI can violate search engine policies.",
    },
  ],
  related: ["seo-aeo-geo", "ai-crawlers", "json-ld-basics", "llms-txt"],
  references: [
    {
      title: "Google Search Central: AI features and your website",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    {
      title: "Google Search Central: Creating helpful, reliable, people-first content",
      url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    },
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
    { title: "Perplexity: Perplexity Crawlers", url: "https://docs.perplexity.ai/guides/bots" },
    { title: "Bing Webmaster Tools", url: "https://www.bing.com/webmasters" },
  ],
};
