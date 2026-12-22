import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "heading-structure",
  lang: "en",
  title: "Heading Structure and Content Depth for SEO and AI",
  description:
    "Headings are your page's table of contents, not a font size. Rules that help search engines and AI find your answers, length myths, and what to ask developers.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "content",
  isHub: true,
  summary: [
    "Headings (H1 to H6) are the markers on a page's title and subtitles. They aren't decoration for making text bigger; they work like a table of contents saying \"this part is about X\". Search engines, AI systems and screen readers (software that reads pages aloud for blind and low-vision users) all use headings to understand a page's structure.",
    "There is no minimum word count. What matters is not length but whether the page offers enough that can't be found elsewhere.",
    "Below are heading rules you can apply at the content planning stage, plus what to check with your developer. To run the check with an AI assistant, use our [copy-ready AI prompts](/en/prompts).",
  ],
  sections: [
    {
      heading: "How headings affect search and AI visibility",
      blocks: [
        {
          type: "p",
          text: "When people skim a page, they read the headings first. Search engines and AI do something similar. If the headings alone sketch out what the page covers, search engines can tell the topic and the role of each part, and AI systems can find and quote the exact part that answers a question.",
        },
        {
          type: "p",
          text: "Services that read web pages to build answers, such as Google's AI Overviews, ChatGPT search and Perplexity, usually rely on the part of a page that matches the question, not the whole page. A heading like \"Overview\" or \"Other\" makes it hard to tell what each part answers. A heading like \"How long do refunds take?\" makes it obvious that the paragraph below is the answer.",
        },
        {
          type: "code",
          text: "H1  How to Check robots.txt and 5 Common Mistakes\n  H2  robots.txt basics\n  H2  How to check your robots.txt right now\n  H2  Five common mistakes\n    H3  1. Disallow: / left in after launch\n    H3  2. Using robots.txt to block indexing\n  H2  Handling AI crawlers",
        },
        {
          type: "p",
          text: "Here the H1 is the page title, H2s are the chapters, and H3s are the points inside a chapter, just like a book's title, chapters and sections.",
        },
      ],
    },
    {
      heading: "Heading rules for content planners",
      blocks: [
        {
          type: "list",
          items: [
            "**One H1 for the page topic**: use the post title or page name as the H1. Google has said multiple H1s aren't a problem, but a single one keeps the topic clear and avoids accessibility tool warnings.",
            "**Match the title and H1**: the title tag is the headline shown in search results. If it says something different from the H1, Google is more likely to rewrite the headline it shows.",
            "**Question or descriptive headings**: \"How is pricing calculated?\" or \"robots.txt basics\" beat \"Overview\", \"Features\" or \"Other\" for both search and AI citation.",
            "**Answer right under the heading**: put the conclusion in the first sentence after a heading, then explain.",
            "**Don't skip levels**: jumping from H2 straight to H4 breaks the outline. If the design needs a smaller heading, change its size in the styling and keep the level.",
            "**Not for decoration**: using headings just to make text stand out, or styling real headings as bold text only, both erase the structure.",
          ],
        },
      ],
    },
    {
      heading: "Myths about content length",
      blocks: [
        {
          type: "p",
          text: "You'll often hear that Google prefers posts over a certain length, but Google has said repeatedly that word count isn't a ranking factor. A short question may be best served by a short answer. The real problem is thin content, not short content. Pages that Google and AdSense treat as low quality tend to share some traits:",
        },
        {
          type: "table",
          head: ["Thin page type", "Example", "What to do"],
          rows: [
            ["Tool screen only", "A single input box and a button", "Add usage notes, how to read results, related guides"],
            ["Near-duplicate pages", "Dozens of pages with only the city name changed", "Consolidate, or add unique information to each"],
            ["Content taken from elsewhere", "Translations or summaries of official docs", "Add first-hand experience, comparisons, examples"],
            ["Empty lists and search pages", "Categories with no posts", "Keep them out of search results (noindex)"],
          ],
        },
        {
          type: "callout",
          label: "Our own example",
          text: "META_SCAN started as a tool site with a URL box and a short intro, and AdSense rejected it several times for low value content. This blog, the About page and the check descriptions on the home page were built to fix that.",
        },
      ],
    },
    {
      heading: "Why the body must be in the page from the start",
      blocks: [
        {
          type: "p",
          text: "Many modern sites load a page and then fill in the content with JavaScript (program code that runs in the browser). Google can run JavaScript to read pages, but that step happens later and can fail. Link preview bots and some AI crawlers (programs that read web pages automatically) don't run JavaScript at all. To them, a page that looks full to you may be empty.",
        },
        {
          type: "list",
          items: [
            "Key body text and headings should be in the HTML the server sends first.",
            "Content inside tabs or expandable sections should also be in that first HTML. Content fetched only on click may be invisible to crawlers.",
            "Lists that open only through a \"Load more\" button should also be reachable through ordinary links to the next page.",
          ],
        },
        {
          type: "p",
          text: "META_SCAN compares the HTML the server sends with the page after JavaScript runs, and its AI Signals card shows how much the body depends on JavaScript. Writing that AI can quote easily is covered in more depth in [getting cited in AI search](/en/blog/ai-search-citation).",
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
            "**Read only the headings**: list a post's headings in order. Check whether they alone convey the flow and the answers.",
            "**Run a checker**: paste the URL into META_SCAN. The content quality checks report the number of H1s, heading order and body length.",
            "**Ask an AI assistant**: in our copy-ready AI prompts page (Prompts in the top menu), the \"Basic SEO tags\" prompt reviews heading structure, and the \"Performance and JavaScript rendering\" prompt checks whether the body depends on JavaScript.",
            "**View the page source**: right-click, choose \"View page source\", and search for the first sentence of the body. If it isn't there, the body is probably being filled in later by JavaScript.",
          ],
        },
      ],
    },
    {
      heading: "What to ask your developer",
      blocks: [
        {
          type: "list",
          items: [
            "Does every page have one H1 that states its topic?",
            "Is large text in the design actually marked up as headings (H1-H3), and is decorative text not marked up as headings?",
            "Do heading levels go H1 → H2 → H3 without skipping?",
            "Is the key body content (posts, product descriptions) in the HTML the server sends first?",
            "Is content inside tabs and accordions included in that first HTML?",
          ],
        },
        {
          type: "callout",
          label: "Request text you can send",
          text: "Could you review the heading structure on our content pages? Each page should have a single H1 (the post title), with section headings as H2 and sub-points as H3, in order. Where other tags were used to match the design's sizes, please switch them to heading tags and adjust the size in the styles. Please also confirm that the body text and tab content are visible in \"View page source\".",
        },
        {
          type: "p",
          text: "The headline shown in search results comes from the title tag, not the headings; see [writing titles and meta descriptions](/en/blog/title-description). If the page still isn't showing up, move on to [why your site isn't on Google](/en/blog/site-not-on-google).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Is having two H1s bad for SEO?",
      a: "Google has said it doesn't penalise based on the number of H1s. For accessibility and clarity, one H1 with the page topic is still recommended.",
    },
    {
      q: "How long should a post be to rank well?",
      a: "There's no set number. What matters is whether it fully answers the searcher's question. A practical benchmark: look at what the top results on the same topic cover, and add something more useful.",
    },
    {
      q: "Does text inside images count as content?",
      a: "Search engines and AI struggle to read text in images as body content. Put important information in text, and give images alt text (a short written description) that explains them.",
    },
  ],
  related: ["title-description", "ai-search-citation", "site-not-on-google"],
  references: [
    {
      title: "Google Search Central: Creating helpful, reliable, people-first content",
      url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    },
    {
      title: "Google Search Central: JavaScript SEO basics",
      url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
    },
    {
      title: "Google Search Central: SEO Starter Guide",
      url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    },
    { title: "W3C WAI: Headings tutorial", url: "https://www.w3.org/WAI/tutorials/page-structure/headings/" },
    {
      title: "Google AdSense Help: Low value content",
      url: "https://support.google.com/adsense/answer/10015918",
    },
  ],
};
