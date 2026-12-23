import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "lighthouse-score",
  lang: "en",
  title: "Reading Your Lighthouse Score: What to Fix First",
  description:
    "Slow pages lose visitors. What the four Lighthouse scores mean, the three metrics that drive performance, and how to give developers clear priorities.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "lighthouse",
  isHub: true,
  summary: [
    "Lighthouse is Google's free web page audit tool. It scores four areas from 0 to 100: performance, accessibility, best practices, and SEO. Chrome DevTools, PageSpeed Insights, and the META_SCAN results screen all run the same engine.",
    "The performance score is a weighted blend of five metrics, and three of them (TBT, LCP, CLS) make up 80%. Rather than chasing the number, understand what those three mean for visitors; it makes setting priorities with your dev team much easier.",
  ],
  sections: [
    {
      heading: "What the scores mean for the business",
      blocks: [
        {
          type: "p",
          text: "When a page loads slowly, ignores a tap for a moment, or shifts just as someone goes to click, visitors don't wait; they leave. If you paid to bring them there, that spend is gone. Lighthouse's performance score turns those experiences into numbers you can track.",
        },
        {
          type: "table",
          head: ["Area", "What it checks", "From the visitor's side"],
          rows: [
            ["Performance", "Load speed, responsiveness, layout stability", "Does it load fast, respond quickly, and stay still?"],
            ["Accessibility", "Image descriptions, text contrast, button names, etc.", "Can people with low vision or older users use it?"],
            ["Best practices", "Secure connection, errors, outdated code, etc.", "Is it safe and free of breakage?"],
            ["SEO", "Basics such as title, description, crawl blocking", "Can search engines read it?"],
          ],
        },
        {
          type: "callout",
          label: "Key point",
          text: "The Lighthouse score itself is not a Google ranking factor. Google uses Core Web Vitals, based on real user data, as one page experience signal, and it weighs less than content relevance. Think of the score as 'not losing visitors' rather than 'ranking higher'.",
        },
      ],
    },
    {
      heading: "The three metrics that drive performance",
      blocks: [
        {
          type: "table",
          head: ["Metric", "In plain words", "Weight"],
          rows: [
            ["TBT (Total Blocking Time)", "Total time the page was frozen and couldn't respond to clicks or typing", "30%"],
            ["LCP (Largest Contentful Paint)", "How long until the largest element (usually the hero image or a big heading) appears", "25%"],
            ["CLS (Cumulative Layout Shift)", "How much content jumped around while loading", "25%"],
            ["FCP (First Contentful Paint)", "How long until the first text or image appears", "10%"],
            ["Speed Index", "How quickly the screen fills in", "10%"],
          ],
        },
        {
          type: "p",
          text: "Weights are for Lighthouse 10. Get TBT, LCP, and CLS under control and most of the score follows; shaving FCP alone barely moves it. Instead of asking the dev team to 'raise the score', start by looking together at which of the three is in the red.",
        },
      ],
    },
    {
      heading: "Common causes for each metric",
      blocks: [
        { type: "h3", text: "Slow LCP: the hero image" },
        {
          type: "p",
          text: "The LCP element is usually a large banner or product image at the top. It slows down when the file is too big, when it's added in a way the browser discovers late, or when a top-of-page image is set to load later (lazy loading). A slow first response from the server pushes every metric back. Agreeing on a file-size limit for marketing banners already helps.",
        },
        { type: "h3", text: "High TBT: heavy scripts" },
        {
          type: "p",
          text: "TBT grows when JavaScript (the code that makes page features work) ties up the browser for long stretches. It often gets worse as third-party scripts pile up: ads, analytics, chat, heatmaps. Every marketing tool you add has a performance cost, so remove the ones you no longer use.",
        },
        { type: "h3", text: "High CLS: things that push in late" },
        {
          type: "p",
          text: "When image sizes aren't reserved, or ads, banners, and cookie notices slide in near the top after loading, the content below jumps. That's how visitors end up clicking an ad instead of the button they aimed for. When adding a promo bar, ask for its space to be reserved up front or for it to sit fixed at the bottom of the screen.",
        },
      ],
    },
    {
      heading: "Accessibility, best practices, and SEO scores",
      blocks: [
        {
          type: "p",
          text: "The other three areas are mostly pass/fail checklists, so fixing a failed item raises the score immediately. They often take less effort than performance work, which makes them good early wins.",
        },
        {
          type: "list",
          items: [
            "**Accessibility**: missing image descriptions (alt), low contrast between text and background, buttons or links without names",
            "**Best practices**: browser console errors, low-resolution images, secure connection (https) issues",
            "**SEO**: missing page description (meta description), crawl blocking, link text that only says 'here' or 'more'",
          ],
        },
        {
          type: "p",
          text: "A Lighthouse SEO score of 100 doesn't guarantee search visibility; it only checks technical basics. That's why META_SCAN shows indexing, preview, and AI signal checklists separately from the Lighthouse scores. See [SEO vs AEO vs GEO](/en/blog/seo-aeo-geo) for how search and AI answers differ, and [heading structure (H1–H6)](/en/blog/heading-structure) for organizing your page content.",
        },
      ],
    },
    {
      heading: "Why the score changes every run",
      blocks: [
        {
          type: "p",
          text: "Lighthouse is a 'lab' measurement: one run under set conditions. The measuring machine, network conditions, and server response time all vary, so the same page scores a few points differently each time. Look at the trend over several runs, not a single number.",
        },
        {
          type: "list",
          items: [
            "PageSpeed Insights and META_SCAN simulate a low-end mobile device on a slow network by default. Scores lower than what you get on an office laptop are normal.",
            "Real visitor experience comes from 'field data' in the Chrome User Experience Report (CrUX). The Core Web Vitals report in Google Search Console shows this data.",
            "In the field, 'good' means LCP of 2.5 seconds or less, INP (how quickly the page responds to clicks and taps) of 200 milliseconds or less, and CLS of 0.1 or less. INP can't be measured in the lab, so TBT serves as a stand-in.",
          ],
        },
      ],
    },
    {
      heading: "How to brief your developers",
      blocks: [
        {
          type: "p",
          text: "Specific requests move faster than \"please get us above 90\". Something like this works:",
        },
        {
          type: "list",
          items: [
            "Please share mobile Lighthouse results for our key pages (home, main landing page, product detail) and tell us which of TBT, LCP, and CLS are over the threshold.",
            "Does the Core Web Vitals report in Search Console show any page groups marked 'Needs improvement' or 'Poor'?",
            "Is the hero image on each key page a sensible size and format, and is it loaded immediately rather than lazily?",
            "Please list the third-party scripts we run (ads, analytics, chat, etc.) and flag any with a large performance impact.",
            "Please list the failed accessibility and SEO items and estimate the effort to fix them.",
          ],
        },
        {
          type: "p",
          text: "The 'Lighthouse suggestions' section at the bottom of META_SCAN's results lists the individual improvements Lighthouse itself reported, ready to forward to a developer. To have an AI assistant turn those results into a prioritized plan, try the copy-ready AI prompts (Prompts in the top menu, `/en/prompts`). To polish what appears in search results as well, see [how to write title and description tags](/en/blog/title-description).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Does the Lighthouse score directly affect rankings?",
      a: "The Lighthouse score itself isn't a ranking factor. Google uses Core Web Vitals, based on real user data, as one page experience signal, and it weighs less than content relevance.",
    },
    {
      q: "Should we aim for 100?",
      a: "No. Performance of 90 or above is in the 'good' range. Beyond that, the effort rarely produces a difference visitors notice. Fixing failed accessibility and SEO items usually pays off more.",
    },
    {
      q: "Should I look at desktop or mobile?",
      a: "Mobile first. Google indexes the mobile version of pages, and if mobile is good, desktop usually follows.",
    },
    {
      q: "Can I check a competitor's score?",
      a: "Yes. Lighthouse can audit any public page. Because scores vary between runs, measure several times with the same tool before comparing.",
    },
  ],
  related: ["seo-aeo-geo", "heading-structure", "title-description"],
  references: [
    {
      title: "Chrome for Developers: Lighthouse performance scoring",
      url: "https://developer.chrome.com/docs/lighthouse/performance/performance-scoring",
    },
    { title: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals" },
    { title: "web.dev: Optimize Largest Contentful Paint", url: "https://web.dev/articles/optimize-lcp" },
    { title: "web.dev: Optimize Cumulative Layout Shift", url: "https://web.dev/articles/optimize-cls" },
    { title: "PageSpeed Insights", url: "https://pagespeed.web.dev/" },
  ],
};
