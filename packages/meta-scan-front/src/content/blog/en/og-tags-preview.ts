import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "og-tags-preview",
  lang: "en",
  title: "Link Preview Not Showing? Fixing Open Graph Tags",
  description:
    "A blank card or wrong image when you share a link is usually an Open Graph tag problem. Why it happens, how to check, and what to ask your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "previews",
  isHub: true,
  summary: [
    "When you paste a link into Slack, LinkedIn, Facebook, X or a messaging app, it turns into a card with a title, description and image. That card is built from the page's Open Graph tags (OG tags, an agreed format for describing a page for sharing).",
    "Blank cards and missing images usually come down to three causes: the image address is wrong, the image can't be fetched, or the service is still showing a cached copy of the old card after you fixed it.",
    "Below you'll find how to check a link before a campaign goes out, and request text you can send your developer. To run the check with an AI assistant, use our [copy-ready AI prompts](/en/prompts).",
  ],
  sections: [
    {
      heading: "Why the preview card matters",
      blocks: [
        {
          type: "p",
          text: "In newsletters, group chats, internal messengers and social posts, people look at the card, not the URL. A card with a clear title and image tells them what the link is about. A blank card, or one showing only your home page logo, gives them less reason to click. On unpaid sharing channels this card is effectively your only pitch.",
        },
        {
          type: "p",
          text: "The card is built by the sharing service's preview bot (a crawler, a program that reads web pages automatically) visiting your page once. What it looks for is the OG tags. They aren't visible on screen; they sit in the head of the page's HTML (the page's source code).",
        },
        {
          type: "callout",
          label: "How this relates to search and AI",
          text: "OG tags don't directly improve Google rankings. But a card that looks right gets clicked and reshared, and that traffic and attention help your brand indirectly. The headline and snippet in Google results come from different tags; see [writing titles and meta descriptions](/en/blog/title-description).",
        },
      ],
    },
    {
      heading: "The five tags you need",
      blocks: [
        {
          type: "p",
          text: "With these five, almost every service builds a proper card. You don't need to write the code yourself, but knowing what should be there makes problems much faster to spot.",
        },
        {
          type: "code",
          text: '<meta property="og:title" content="Page title" />\n<meta property="og:description" content="One or two sentences" />\n<meta property="og:image" content="https://yourdomain.com/og.png" />\n<meta property="og:url" content="https://yourdomain.com/page" />\n<meta property="og:type" content="website" />',
        },
        {
          type: "table",
          head: ["Tag", "What it does on the card", "Common mistake"],
          rows: [
            ["og:title", "Card headline", "Same title on every page"],
            ["og:description", "Card description", "Left empty or far too long"],
            ["og:image", "Card image", "An address without the domain, like '/og.png'"],
            ["og:url", "The page's preferred address", "A staging or local address slipped in"],
            ["og:type", "Kind of content", "Blog posts left as website (article is better)"],
          ],
        },
      ],
    },
    {
      heading: "Why the image doesn't show",
      blocks: [
        {
          type: "list",
          items: [
            "**Address without the domain**: og:image must be a full address starting with 'https://'. Many preview bots can't resolve '/og.png' on their own.",
            "**Image can't be fetched**: images behind a login, hotlink protection (a setting that stops other sites loading your images), or a folder blocked in robots.txt (the file that tells crawlers where they may go) are out of reach for preview bots too. Open the image address in a private browser window to test.",
            "**Size and ratio**: a wide 1200×630 pixel image (about 1.91:1) is the safest choice. Too small and it shows as a tiny thumbnail; too heavy and the fetch can fail.",
            "**Tags added later by JavaScript**: most preview bots don't run JavaScript (the code that builds parts of the page after it loads). Tags added that way are invisible to them, so they must be in the HTML the server sends first.",
          ],
        },
        {
          type: "callout",
          label: "Check it yourself",
          text: "Right-click the page, choose \"View page source\", and press Ctrl+F (Cmd+F on Mac) to search for og:image. If it's not in the source but does appear in the browser's developer tools, it's being added by JavaScript; let your developer know.",
        },
      ],
    },
    {
      heading: "Fixed it, but the old card still shows",
      blocks: [
        {
          type: "p",
          text: "Each service stores (caches) preview cards for a while. Even after you fix the tags, a link that was already shared may keep showing the old card. Each service's debugger tool can make it fetch again. It's a good habit to run campaign links through these tools before they go out.",
        },
        {
          type: "table",
          head: ["Service", "Tool", "How"],
          rows: [
            ["Facebook / Instagram", "Meta Sharing Debugger", "Enter the URL, then \"Scrape Again\""],
            ["LinkedIn", "Post Inspector", "Entering the URL fetches it fresh"],
            ["Slack", "No dedicated tool", "Share a new link with something like '?v=2' appended"],
            ["KakaoTalk", "Kakao sharing debugger", "Enter the URL, then clear the cache"],
          ],
        },
        {
          type: "p",
          text: "X (Twitter) checks 'twitter:' tags first and falls back to OG tags, so OG alone gives you a basic card. To get the large image card, set 'twitter:card' to 'summary_large_image'; without it you get a small square thumbnail.",
        },
      ],
    },
    {
      heading: "A different card for every page",
      blocks: [
        {
          type: "p",
          text: "Many sites set one OG tag set for the whole site. Then every post or product you share shows the home page card, and the recipient can't tell what the link is about. At minimum, match each page's OG title and description to its own title and description, and prepare dedicated images for pages that get shared a lot: campaign landing pages, blog posts, key products.",
        },
        {
          type: "list",
          items: [
            "Keep important text and logos in the centre of the image; services crop the edges differently.",
            "Don't rely on text inside the image alone; put the key message in og:title too.",
            "Even if pages share an image, give each its own title and description.",
          ],
        },
        {
          type: "p",
          text: "META_SCAN's Preview card mocks up how your page will look on KakaoTalk, Google and X, and flags missing tags and image size. To run the check with an AI assistant, copy the \"Social sharing (Open Graph)\" prompt from our copy-ready AI prompts page (Prompts in the top menu).",
        },
      ],
    },
    {
      heading: "What to ask your developer",
      blocks: [
        {
          type: "list",
          items: [
            "Does every page's HTML include og:title, og:description, og:image, og:url and og:type?",
            "Are og:image and og:url full production addresses starting with 'https://', not staging ones?",
            "Are the tags in the HTML the server sends, rather than added later by JavaScript?",
            "Do detail pages (posts, products) get their own title, description and image automatically?",
            "Is twitter:card set to summary_large_image?",
          ],
        },
        {
          type: "callout",
          label: "Request text you can send",
          text: "When our links are shared, the preview card is empty or only shows the home page image. Please add og:title, og:description, og:image and og:url to every page with page-specific values, using full https image addresses. I'll send 1200×630 images for the campaign pages separately. Once it's live, please share one URL I can check in the Meta Sharing Debugger and LinkedIn Post Inspector.",
        },
        {
          type: "p",
          text: "If sharing works but the page still doesn't appear in search, the cause is probably elsewhere. Continue with [why your site isn't on Google](/en/blog/site-not-on-google) and [SEO vs AEO vs GEO](/en/blog/seo-aeo-geo).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What size should og:image be?",
      a: "1200×630 pixels is the most widely used. Services crop differently, so keep important text and logos in the centre with some margin at the edges.",
    },
    {
      q: "The preview only fails on one service.",
      a: "Run the URL through that service's debugger. It shows which tags it picked up and any errors. If the link was shared before, clear or refresh its cache and share again.",
    },
    {
      q: "Do OG tags affect search rankings?",
      a: "Not directly. But a proper card earns clicks when shared, and the resulting visits and mentions help indirectly.",
    },
  ],
  related: ["site-not-on-google", "seo-aeo-geo", "title-description"],
  references: [
    { title: "The Open Graph protocol", url: "https://ogp.me/" },
    { title: "Meta for Developers: Sharing Debugger", url: "https://developers.facebook.com/tools/debug/" },
    { title: "LinkedIn Post Inspector", url: "https://www.linkedin.com/post-inspector/" },
    {
      title: "X Developer: Cards markup",
      url: "https://developer.x.com/en/docs/x-for-websites/cards/overview/markup",
    },
  ],
};
