import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "title-description",
  lang: "en",
  title: "Title Tags and Meta Descriptions: Earn the Click",
  description:
    "Your title and meta description shape how a page appears in Google results and AI citations. What good looks like, how to check, and what to ask your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "basicSeo",
  isHub: true,
  summary: [
    "The title tag (the page's official name) and meta description (a short summary of the page) are mostly invisible on the page itself, but they become the blue headline and the grey snippet underneath it in Google results. They are the first sentence people read before deciding whether to click.",
    "A good title is unique to each page and puts the page's topic first. The meta description doesn't affect rankings, but it does affect clicks. Aim for roughly 50 to 60 characters for titles and 120 to 160 for descriptions in English.",
    "The last section has a checklist and request text you can send your developer as-is. To run the check with an AI assistant, use our [copy-ready AI prompts](/en/prompts).",
  ],
  sections: [
    {
      heading: "Why marketers and PMs should care",
      blocks: [
        {
          type: "p",
          text: "The title tag lives in the page's HTML (the source code the browser reads). Visitors don't see it in the body of the page, but it is used as the browser tab name, the bookmark name, and the clickable headline in Google results. The meta description sits in the same HTML as a one- or two-sentence summary and can appear as the grey text under that headline.",
        },
        {
          type: "p",
          text: "On a results page, people scan two lines and pick where to go. Those two lines are effectively free ad copy you write yourself. Even at the same ranking position, a vague title, or the same title on every page, sends the click to someone else.",
        },
        {
          type: "p",
          text: "The same goes for AI answers. Google's AI Overviews build answers from Google's search index (the store of pages Google has collected) and attach source links. Services that search the web to answer, such as ChatGPT search and Perplexity, also show their sources as links, often alongside the page title. Every service displays this differently, but the principle holds: if the title clearly says what the page is about, both people and AI systems understand it correctly.",
        },
        {
          type: "callout",
          label: "In one line",
          text: "The title is the headline in search results; the description is the line underneath. Make both unique per page and specific about what the reader gets.",
        },
      ],
    },
    {
      heading: "What makes a good title",
      blocks: [
        {
          type: "list",
          items: [
            "**The page's topic comes first**: results truncate long titles from the end. \"Page topic - Brand\" keeps the important part when cut; \"Brand - Page topic\" may not.",
            "**Words your customers actually use**: prefer the phrase people type into a search box over internal jargon. \"Site not showing up on Google\" is closer to how people ask than \"indexing failure remediation\".",
            "**Matches the on-page headline (H1)**: the H1 is the big heading at the top of the page body. When the title and H1 say different things, Google is more likely to rewrite the headline it shows.",
            "**No keyword lists**: \"SEO, SEO checker, SEO audit, free SEO\" looks like spam, and Google will usually replace it.",
            "**One per page**: if the home page, product pages and blog posts all share one title, search engines struggle to tell them apart.",
          ],
        },
        {
          type: "table",
          head: ["Weak", "Better", "Why"],
          rows: [
            ["Home", "Free SEO/AEO/GEO Checker - META_SCAN.BIZ", "Says what the site does"],
            ["Blog", "How to Check robots.txt and 5 Common Mistakes", "Each post shows its own topic"],
            ["Product | Shop | Shoes | Sneakers | Cheap", "Lightweight Running Shoe OO, Size 9 - Brand", "Describes the product instead of listing words"],
          ],
        },
      ],
    },
    {
      heading: "When Google rewrites your title",
      blocks: [
        {
          type: "p",
          text: "Sometimes the headline in results isn't the title you wrote. Google calls this headline a \"title link\". It looks at your title tag first, but if it decides the title doesn't describe the page well, it may use the H1, other headings, or the text other sites use when linking to you. The usual triggers are:",
        },
        {
          type: "list",
          items: [
            "The title is empty or meaningless, like \"Home\" or \"Untitled\"",
            "Many pages on the site share the same title",
            "The title is very long or repeats keywords",
            "The title and the page's main heading say different things",
          ],
        },
        {
          type: "callout",
          label: "Our own example",
          text: "For a while every META_SCAN page had the title \"META_SCAN.BIZ\" and the same description, because the values lived only in the shared layout. Each page now gets its own, in the form \"META_SCAN.BIZ - page topic\".",
        },
      ],
    },
    {
      heading: "Writing a description that earns the click",
      blocks: [
        {
          type: "p",
          text: "Google says it doesn't use the meta description for ranking. It is still worth writing, because it shows up in results and influences clicks. If a sentence in the body matches the search better, Google may show that instead. So the description should be the best summary of what someone gets from this page.",
        },
        {
          type: "list",
          items: [
            "Be specific. \"We provide a wide range of information\" tells the reader nothing.",
            "Include facts that help people decide: \"7 checks\", \"takes 5 minutes\", \"free\". Only if they are true.",
            "Write one per page. When the same sentence repeats, Google tends to ignore it and pull text from the body.",
            "It can show up in link previews. The text in Slack or LinkedIn cards usually comes from separate tags, but some services fall back to the description when those are missing.",
          ],
        },
        {
          type: "table",
          head: ["Field", "English target", "Korean target", "If longer"],
          rows: [
            ["title", "~50-60 characters", "~25-35 characters", "Cut off with …"],
            ["description", "~120-160 characters", "~80-120 characters", "Truncated or replaced by body text"],
          ],
        },
        {
          type: "p",
          text: "These are working guidelines, not official limits. Google truncates by screen width, not character count, and wide characters run out of room sooner. Order matters more than length: put the most important words first so the meaning survives a cut.",
        },
      ],
    },
    {
      heading: "How to check without touching code",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Ask Google**: search for `site:yourdomain.com` to see the pages Google has, with the titles and snippets it actually shows. Look for repeated titles.",
            "**View the page source**: right-click the page, choose \"View page source\", then press Ctrl+F (Cmd+F on Mac) and search for `<title>` and `description` to see the exact text.",
            "**Run a checker**: paste the URL into META_SCAN. The Basic SEO card flags missing or over-long titles and descriptions, and the Preview card shows what the search result will look like.",
            "**Search Console performance report**: Google Search Console is Google's free site management tool. Pages with many impressions but a low click-through rate are the first candidates for a better title and description.",
          ],
        },
        {
          type: "p",
          text: "If you'd rather have an AI assistant do the review, copy the \"Basic SEO tags\" prompt from our copy-ready AI prompts page (Prompts in the top menu) and paste it into ChatGPT or Claude. It checks the title and description along with the preferred URL and heading structure in one go.",
        },
      ],
    },
    {
      heading: "What to ask your developer",
      blocks: [
        {
          type: "p",
          text: "A common split: marketing or product writes the words, and the developer makes sure each page can carry its own values.",
        },
        {
          type: "list",
          items: [
            "Does every page have exactly one title and one meta description?",
            "Are they set per page, not hard-coded once in the shared layout?",
            "Are pages that exist in bulk (products, articles) generated from their data, e.g. \"Product name - Category - Brand\"?",
            "Can marketing edit the copy for key pages in a CMS or config file without a code change?",
            "Do the title and the page's H1 say the same thing?",
          ],
        },
        {
          type: "callout",
          label: "Request text you can send",
          text: "Attached is a list of our key pages with the title and meta description we want for each. Please make sure these values end up in each page's HTML. For product and blog detail pages, please generate them automatically as \"Product name (or post title) - Brand\". After deploying, could you confirm in the page source that each page has its own title and description?",
        },
        {
          type: "p",
          text: "The card people see when a link is shared comes from separate tags; see [fixing link previews with Open Graph](/en/blog/og-tags-preview). For the on-page headline structure, read [heading structure and content depth](/en/blog/heading-structure), and if the same page opens at several URLs, see [canonical tags](/en/blog/canonical-tag).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Should the title include our brand name?",
      a: "It's not required, but it's common. Google often shows the site name separately, so keep the brand short and at the end, with the page topic up front.",
    },
    {
      q: "What happens if we leave the description empty?",
      a: "Google picks a sentence from the body. It may not be the one you'd choose, and some link previews will show an empty description.",
    },
    {
      q: "Do we need different titles to appear in AI answers?",
      a: "There is no separate rule. Google says its AI features have no extra requirements beyond the usual Search fundamentals. A title that clearly states the page's topic helps in both search and AI answers.",
    },
    {
      q: "Should we use the meta keywords tag?",
      a: "Google has said for years that it doesn't use meta keywords. Adding them has no effect, so it isn't worth the time.",
    },
  ],
  related: ["og-tags-preview", "heading-structure", "site-not-on-google"],
  references: [
    {
      title: "Google Search Central: Influencing your title links in search results",
      url: "https://developers.google.com/search/docs/appearance/title-link",
    },
    {
      title: "Google Search Central: Control your snippets in search results",
      url: "https://developers.google.com/search/docs/appearance/snippet",
    },
    {
      title: "Google Search Central: SEO Starter Guide",
      url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    },
    {
      title: "Google Search Central: AI features and your website",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    {
      title: "Next.js Docs: generateMetadata",
      url: "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    },
  ],
};
