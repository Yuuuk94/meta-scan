import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "json-ld-basics",
  lang: "en",
  title: "Structured Data (JSON-LD) Basics for Marketers",
  description:
    "Structured data tells search engines and AI exactly who wrote a page, when, and what your company is called. What to expect and what to ask your developer.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "aiSignals",
  summary: [
    "Structured data restates key facts about a page in a fixed, machine-readable format: \"this is a blog post, this person wrote it, this is our official company name and logo\". It uses a shared vocabulary called Schema.org, and Google recommends writing it in a format called JSON-LD.",
    "Adding structured data won't lift your rankings. What it does is make pages eligible for enhanced results (rich results such as ratings, prices and breadcrumbs) and help search engines and AI interpret your brand and pages correctly.",
    "Below: which types fit which pages, the rules to follow, and request text for your developer. To run the check with an AI assistant, use our [copy-ready AI prompts](/en/prompts).",
  ],
  sections: [
    {
      heading: "The problem structured data solves",
      blocks: [
        {
          type: "p",
          text: "A person looking at a page knows at once: \"this is a product page and it costs $30\", or \"this is a blog post from March\". Search engines and AI read the body text and infer the same, but inference can go wrong, especially when your company name appears in several spellings or a regular and a sale price sit side by side.",
        },
        {
          type: "p",
          text: "Structured data is a way to write those facts down again with labels attached: \"official company name: X\", \"logo: this image\", \"official social profiles: these URLs\", \"published: 2026-11-11\". Visitors don't see it; it lives inside the page's HTML (its source code).",
        },
        {
          type: "table",
          head: ["Term", "Plain meaning"],
          rows: [
            ["Schema.org", "A shared vocabulary created by Google, Microsoft, Yahoo and Yandex: a list of labels such as Organization, Article and Product"],
            ["JSON-LD", "One way of writing those labels, in a separate block kept apart from the visible page code, which makes it easy to maintain; Google recommends it"],
            ["Rich results", "Search results with extra information attached, such as star ratings, prices or a breadcrumb trail"],
          ],
        },
      ],
    },
    {
      heading: "What you can realistically expect",
      blocks: [
        {
          type: "list",
          items: [
            "**Rankings**: Google says structured data is not a ranking factor. Adding it won't move you up.",
            "**Rich results**: breadcrumbs (BreadcrumbList), product prices and reviews (Product), events, recipes and job postings can appear as rich results when the requirements are met. Google decides whether to show them.",
            "**FAQ and HowTo were scaled back**: since 2023, FAQ rich results appear only for well-known, authoritative government and health sites, and HowTo rich results are no longer shown. For most sites, FAQPage markup won't expand questions in search results.",
            "**Accurate interpretation**: facts such as your company name, logo, official social profiles and publish dates are stated plainly, leaving less room for misinterpretation.",
          ],
        },
        {
          type: "callout",
          label: "And AI answers?",
          text: "Google says no special structured data is needed to appear in AI features such as AI Overviews, and stresses that any structured data you use must match the visible content. So structured data isn't a switch that gets you into AI answers. It's better understood as support that keeps search engines and AI from misreading your information.",
        },
      ],
    },
    {
      heading: "Which types fit which pages",
      blocks: [
        {
          type: "p",
          text: "You don't need every type, just the ones that match each page. The marketing or product decision is \"which facts do we want to state officially, on which pages\"; writing the code is the developer's job.",
        },
        {
          type: "table",
          head: ["Type", "Where", "What it states"],
          rows: [
            ["Organization", "Home page", "Official name, site URL, logo, official social profiles (sameAs)"],
            ["WebSite", "Home page", "Site name and URL"],
            ["Article / BlogPosting", "Blog posts, news", "Headline, published date, modified date, author"],
            ["BreadcrumbList", "Pages in a hierarchy", "A trail like Home > Category > This page"],
            ["FAQPage", "Pages with a visible Q&A list", "Question and answer pairs"],
            ["Product", "Product detail pages", "Name, price, availability, review rating"],
            ["SoftwareApplication / WebApplication", "Product or app pages", "Name, category, price"],
          ],
        },
        {
          type: "p",
          text: "META_SCAN's blog posts carry Article, BreadcrumbList and FAQPage; the home page carries WebApplication, WebSite and Organization. If a page has a real, visible FAQ, FAQPage is still worth adding even without the rich result, because it tells machines clearly that the page contains these questions and answers.",
        },
      ],
    },
    {
      heading: "What it looks like, and the rules",
      blocks: [
        {
          type: "p",
          text: "You won't write this yourself, but recognising it makes conversations with developers easier. A blog post's JSON-LD looks roughly like this:",
        },
        {
          type: "code",
          text: '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Article",\n  "headline": "How to Check robots.txt and 5 Common Mistakes",\n  "datePublished": "2026-11-12",\n  "dateModified": "2026-12-22",\n  "author": { "@type": "Person", "name": "Author name" },\n  "publisher": { "@type": "Organization", "name": "META_SCAN.BIZ" }\n}\n</script>',
        },
        {
          type: "list",
          items: [
            "**Match what's on screen**: reviews or FAQs that exist only in structured data, not on the page, break Google's policies and can lead to a manual action (a penalty applied by a Google reviewer).",
            "**Unique values per page**: the same headline or date on every post is a common mistake. Generate values from each page's data.",
            "**Fill required properties**: each type has properties Google requires; without them the page isn't eligible for rich results.",
            "**Formats**: use international date format like '2026-11-12', and full 'https://' addresses for logos and images.",
            "**One version of company facts**: keep the company name, logo and social profiles identical across the whole site.",
          ],
        },
      ],
    },
    {
      heading: "How to check it's working",
      blocks: [
        {
          type: "table",
          head: ["Tool", "What it tells you"],
          rows: [
            ["Google Rich Results Test", "Enter a URL to see the structured data Google detects, rich result eligibility and missing required fields"],
            ["Schema Markup Validator", "Checks against the full Schema.org vocabulary, regardless of Google support"],
            ["Search Console > Enhancements", "Valid and invalid pages per type across the whole site, over time"],
          ],
        },
        {
          type: "p",
          text: "The Rich Results Test only needs a URL, so anyone can use it. META_SCAN's AI Signals card also shows whether a page has JSON-LD and which types it contains. For a deeper review with an AI assistant, copy the \"Structured data (JSON-LD)\" prompt from our copy-ready AI prompts page (Prompts in the top menu).",
        },
      ],
    },
    {
      heading: "What to ask your developer",
      blocks: [
        {
          type: "list",
          items: [
            "Does the home page have Organization (official name, logo, social profiles) and WebSite?",
            "Do blog and news posts get Article or BlogPosting (headline, published, modified, author) generated per post?",
            "Do product pages have Product (name, price, availability) matching the values on screen?",
            "Is FAQPage used only where a FAQ is visible, and nothing that isn't on screen?",
            "After deploying, does the Rich Results Test show no errors?",
          ],
        },
        {
          type: "callout",
          label: "Request text you can send",
          text: "Please add structured data (JSON-LD) so search engines and AI can read our company and content information accurately. On the home page: Organization (official name, logo, and the attached list of official social profiles) and WebSite. On blog posts: Article with headline, published date, modified date and author, generated per post. Values must match what's on the page. Once live, please share a screenshot of the Rich Results Test.",
        },
        {
          type: "p",
          text: "To get cited in AI answers, the body text itself also needs to be easy to quote. Continue with [getting cited in AI search](/en/blog/ai-search-citation) and [SEO vs AEO vs GEO](/en/blog/seo-aeo-geo). Search result headlines and snippets are covered in [writing titles and meta descriptions](/en/blog/title-description).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Will structured data improve our rankings?",
      a: "Google says it isn't a ranking factor. Rich results can raise click-through rates, which is an indirect benefit.",
    },
    {
      q: "Without structured data, can we still appear in AI answers?",
      a: "Yes. Google says no special structured data is needed for its AI features. Structured data helps convey facts accurately; the essentials are a page that can be indexed and content worth citing.",
    },
    {
      q: "Can a page have more than one JSON-LD block?",
      a: "Yes. You can split types into separate blocks or combine them in one. Just avoid stating the same fact two different ways.",
    },
  ],
  related: ["ai-search-citation", "seo-aeo-geo", "title-description"],
  references: [
    {
      title: "Google Search Central: Introduction to structured data markup",
      url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
    },
    {
      title: "Google Search Central: General structured data guidelines",
      url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
    },
    {
      title: "Google Search Central Blog: Changes to HowTo and FAQ rich results (2023)",
      url: "https://developers.google.com/search/blog/2023/08/howto-faq-changes",
    },
    {
      title: "Google Search Central: AI features and your website",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    { title: "Schema.org", url: "https://schema.org/" },
    { title: "Google Rich Results Test", url: "https://search.google.com/test/rich-results" },
    { title: "Schema Markup Validator", url: "https://validator.schema.org/" },
  ],
};
