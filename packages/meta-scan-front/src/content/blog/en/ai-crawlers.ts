import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "ai-crawlers",
  lang: "en",
  title: "AI Crawlers (GPTBot and Others): Allow or Block",
  description:
    "Keep your content out of AI training but still appear in ChatGPT and Perplexity answers: the main AI crawlers, picking a policy, what to ask your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "aiSignals",
  summary: [
    "An **AI crawler** is a program an AI company uses to visit web pages automatically and fetch their content. Companies run separate crawlers for separate jobs: **model training**, **AI search and answers**, and **visits made only when a user asks**.",
    "Knowing the split lets you choose a policy like \"don't train on our content, but show our brand in search answers\". Block everything without distinguishing, and you also lose the chance to be cited as a source in ChatGPT and Perplexity answers.",
    "You set this in a rules file called robots.txt. robots.txt is a voluntary convention, though, so if something truly must be blocked, that takes a server or CDN-level block as well.",
  ],
  sections: [
    {
      heading: "Why marketers and PMs should care about this setting",
      blocks: [
        {
          type: "p",
          text: "AI crawler settings usually get decided by engineering or security. Yet that one setting directly determines whether your brand can appear in AI answers. A blanket block added out of copyright concerns can end up blocking search-answer visibility along with training.",
        },
        {
          type: "p",
          text: "So this is a business decision before it's a technical one. \"Do we allow our content to be used for AI training?\" and \"do we want to be cited as a source in AI search answers?\" are different questions, and you can answer each one separately.",
        },
      ],
    },
    {
      heading: "The main AI crawlers at a glance",
      blocks: [
        {
          type: "p",
          text: "The \"name\" column is the name a crawler identifies itself with when it visits (its user-agent). robots.txt rules are written against these names.",
        },
        {
          type: "table",
          head: ["Name", "Company", "Purpose"],
          rows: [
            ["GPTBot", "OpenAI", "Collects data for model training"],
            ["OAI-SearchBot", "OpenAI", "Surfaces sites in ChatGPT search"],
            ["ChatGPT-User", "OpenAI", "Visits when a ChatGPT user asks it to"],
            ["ClaudeBot", "Anthropic", "Collects data for model training"],
            ["Claude-SearchBot", "Anthropic", "Crawls to improve search results"],
            ["Claude-User", "Anthropic", "Visits on a user's request"],
            ["PerplexityBot", "Perplexity", "Surfaces sites in Perplexity search"],
            ["Perplexity-User", "Perplexity", "Visits on a user's request"],
            ["Google-Extended", "Google", "Control token for Gemini training and grounding"],
            ["Applebot-Extended", "Apple", "Control token for Apple's generative model training"],
            ["CCBot", "Common Crawl", "Public web archive (a source for many AI training sets)"],
          ],
        },
        {
          type: "p",
          text: "Google-Extended and Applebot-Extended aren't separate crawlers but usage flags you set in [robots.txt](/en/blog/robots-txt). Googlebot and Applebot do the visiting; the flag only decides whether that data may be used for generative AI. Google states that blocking Google-Extended doesn't affect visibility or ranking in Google Search.",
        },
      ],
    },
    {
      heading: "Choosing the right policy for your company",
      blocks: [
        {
          type: "table",
          head: ["Goal", "Training crawlers", "Search and answer crawlers"],
          rows: [
            ["Maximum AI search visibility", "Allow", "Allow"],
            ["Appear in search answers, but no training", "Block", "Allow"],
            ["Keep away from AI", "Block", "Block"],
          ],
        },
        {
          type: "list",
          items: [
            "**Businesses that live on being discovered** (free tools, brand blogs, product pages): the first or second option is typical.",
            "**When the content is the product** (paywalled articles, member-only material): consider blocking training, possibly only for the paid folders.",
            "**The cost of option three**: blocking search crawlers too removes the chance to be cited in AI answers. Factor in that a competitor may get cited instead.",
          ],
        },
        {
          type: "callout",
          label: "Before you decide",
          text: "Changing robots.txt doesn't delete data that was already collected. It only applies to future visits.",
        },
      ],
    },
    {
      heading: "What the setting actually looks like",
      blocks: [
        {
          type: "p",
          text: "Your developer will write it, but knowing its shape makes requesting and reviewing easier. Here's a \"block training, allow search\" example. `Disallow: /` means block everything; `Allow: /` means allow everything.",
        },
        {
          type: "code",
          text: "User-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: Google-Extended\nDisallow: /\n\nUser-agent: CCBot\nDisallow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: https://yourdomain.com/sitemap.xml",
        },
        {
          type: "p",
          text: "One thing is easy to miss. A crawler that finds a group of rules with its own name follows only that group and ignores the `User-agent: *` group meant for everyone. So paths that should be blocked for all, like an admin area, must be repeated in each named group.",
        },
      ],
    },
    {
      heading: "When robots.txt isn't enough",
      blocks: [
        {
          type: "list",
          items: [
            "**User-initiated visits**: companies note that agents like ChatGPT-User, which open a page because a user asked, may treat robots.txt differently from automatic crawlers. Check the current official docs.",
            "**Bots that ignore the rules**: scrapers that hide their name or ignore robots.txt can only be stopped by a server firewall or a CDN's bot management.",
            "**Impersonators**: anyone can fake a crawler name. OpenAI and others publish their crawler IP ranges, so logs should be checked against IPs as well.",
          ],
        },
        {
          type: "callout",
          label: "The opposite happens too",
          text: "CDNs such as Cloudflare offer one-click AI crawler blocking, and depending on settings it may be on by default for newly added domains. If robots.txt is open but you never show up in [AI search](/en/blog/ai-search-citation), ask for the CDN settings to be checked.",
        },
      ],
    },
    {
      heading: "What to ask your developer, and how to verify",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Please apply our chosen policy (for example, block training, allow search) in robots.txt.",
            "Please make sure shared blocked paths are repeated in each named group.",
            "Please confirm the CDN or firewall AI bot settings match the policy.",
            "Please check server or CDN logs to confirm allowed crawlers actually visit and aren't getting 403 errors.",
            "Please check the robots.txt report in Google Search Console for syntax errors.",
          ],
        },
        {
          type: "callout",
          label: "Sample request",
          text: "“We don't want our content used for AI training, but we do want to appear in AI search answers like ChatGPT and Perplexity. Please set robots.txt and the CDN to block training crawlers and allow search crawlers, and confirm it in the logs once it's live.”",
        },
        {
          type: "p",
          text: "Afterwards, open `/robots.txt` in a browser yourself, and check META_SCAN's AI signals card to see whether the main AI search crawlers are blocked. To audit with your own AI assistant, copy the AI crawler audit prompt (the Prompts page in the top menu). Crawler names change as company policies evolve, so confirm the latest names in the official docs below before configuring.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "If I block GPTBot, is data already collected deleted?",
      a: "No. robots.txt only applies to future visits. Data already collected is handled under each company's own policy.",
    },
    {
      q: "Does blocking Google-Extended hurt my Google ranking?",
      a: "No. Google states that Google-Extended doesn't affect inclusion or ranking in Google Search. AI Overviews in Google Search use the regular search index and are separate from Google-Extended.",
    },
    {
      q: "Can I block all AI bots with one line?",
      a: "robots.txt has no directive meaning \"all AI bots\"; you list them by name. For bulk blocking, a CDN's bot management feature is easier to maintain.",
    },
  ],
  related: ["ai-search-citation", "robots-txt", "llms-txt"],
  references: [
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
    {
      title: "Anthropic: Does Anthropic crawl data from the web?",
      url: "https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
    },
    { title: "Perplexity: Perplexity Crawlers", url: "https://docs.perplexity.ai/guides/bots" },
    {
      title: "Google Search Central: Google's common crawlers (including Google-Extended)",
      url: "https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers",
    },
    { title: "Apple: About Applebot", url: "https://support.apple.com/en-us/119829" },
  ],
};
