import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "hreflang",
  lang: "en",
  title: "Wrong Language in Search Results? A hreflang Guide",
  description:
    "Searchers getting the wrong language, or translations never showing up? Check hreflang: what it is, common mistakes, how to check it, what to ask for.",
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-22",
  hub: "i18n",
  isHub: true,
  summary: [
    "hreflang is an invisible label that tells search engines \"the Korean version of this page is here, the English version is there\". Google uses it to show Korean speakers the Korean page and English speakers the English one.",
    "The big prerequisite is that **each language needs its own address**. If one address switches language based on cookies or browser settings, search engines only ever see one language, and the money spent on translation does very little for search.",
  ],
  sections: [
    {
      heading: "What goes wrong when languages aren't linked",
      blocks: [
        {
          type: "p",
          text: "You've built English and Japanese pages to reach new markets, yet a US user searching your brand name gets the Korean page first. They land on something they can't read and leave, while your translated pages barely appear in results. The reverse happens too: Korean users get sent to the English page.",
        },
        {
          type: "p",
          text: "Search engines don't reliably work out on their own that the same content exists in several languages. hreflang states that relationship explicitly. If you run, or plan to run, a multilingual site, getting this link right shapes your international traffic as much as the translation itself.",
        },
        {
          type: "callout",
          label: "Key point",
          text: "A site in one language doesn't need hreflang. It only matters when the same content exists in other languages or for other regions.",
        },
      ],
    },
    {
      heading: "What hreflang looks like",
      blocks: [
        {
          type: "p",
          text: "The most common method is a set of lines in the invisible information block at the top of each page (`<head>`). Every language version must carry the same complete list, **including itself**.",
        },
        {
          type: "code",
          text: '<!-- Identical on both the Korean and English pages -->\n<link rel="alternate" hreflang="ko" href="https://example.com/ko/pricing" />\n<link rel="alternate" hreflang="en" href="https://example.com/en/pricing" />\n<link rel="alternate" hreflang="x-default" href="https://example.com/en/pricing" />',
        },
        {
          type: "list",
          items: [
            "Languages use the two-letter international standard code (ISO 639-1): `ko`, `en`, `ja`.",
            "To target a region as well, add a country code (ISO 3166-1): `en-US`, `en-GB`, `zh-TW`.",
            "Common typos: Korean is `ko`, not `kr`; the UK is `en-GB`, not `en-UK`. A country code can't be used on its own.",
            "`x-default` is the page to show when no version matches the user's language, usually a language picker or your most general version. It's optional but makes your intent clear.",
          ],
        },
        {
          type: "p",
          text: "The same information can go in the server's response details (HTTP headers) or in your [sitemap.xml](/en/blog/sitemap-xml) instead of the page code. Pick one method; mixing them is hard to maintain. Which one fits depends on page count and your system, so let your developer choose.",
        },
      ],
    },
    {
      heading: "The four most common mistakes",
      blocks: [
        {
          type: "table",
          head: ["Mistake", "Result"],
          rows: [
            ["The Korean page points to English, but the English page doesn't point back", "Google ignores the link"],
            ["A page leaves itself out of the list", "Breaks the recommended format; some tools flag it as an error"],
            ["A listed address redirects elsewhere or doesn't exist (404)", "That language link is ignored"],
            ["Every language page's main address (canonical) points to one language", "The other language pages drop out of search"],
          ],
        },
        {
          type: "p",
          text: "The first rule, return links, exists so another site can't simply claim your page as its translation. Google only accepts the relationship when both pages point at each other.",
        },
        {
          type: "p",
          text: "The fourth mistake is the easiest to miss. A canonical tag picks the main address to show in search when the same content lives at several addresses. Translations are different content, so each language page should name itself as canonical. The [canonical tag guide](/en/blog/canonical-tag) explains this in more detail.",
        },
      ],
    },
    {
      heading: "The cookie and auto-redirect trap",
      blocks: [
        {
          type: "p",
          text: "Many sites switch language automatically based on location, browser language, or cookies (small settings stored in the browser). That's convenient for people but a problem for search engines. Google's crawler mostly visits from the US, with no language preference and no cookies, so it keeps seeing the same single language.",
        },
        {
          type: "callout",
          label: "META_SCAN's own case",
          text: "META_SCAN originally chose the language from a cookie, not the URL. Visiting `/en` with a Korean cookie showed Korean, so to search engines `/ko` and `/en` were duplicate pages. Now the language in the URL always wins, and the cookie only decides where a first-time visitor is sent.",
        },
        {
          type: "list",
          items: [
            "A language-specific address always shows that language. The address decides the language.",
            "Auto-redirect only from the language-neutral entry point (`/`), never from an address that already has a language.",
            "Offer a banner such as \"English version available\" or a language switcher instead.",
          ],
        },
        {
          type: "p",
          text: "hreflang links translations; it doesn't make them good enough to rank. Unedited machine translation can be judged low quality, so have a person review at least your key pages.",
        },
      ],
    },
    {
      heading: "How to check it, and what to ask your developer",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "On each language page, open View page source and search for `hreflang`. Every language page should carry the same list.",
            "Open each listed address in a private window (no cookies) and confirm it loads and shows the right language.",
            "In Google Search Console (Google's free tool that shows how Google sees your site), run URL Inspection on the English page and confirm the canonical Google chose is that English page itself.",
            "META_SCAN's 'Intl & UX' card checks whether hreflang is present, along with the mobile screen setting (viewport).",
          ],
        },
        {
          type: "p",
          text: "Ask your developer for the following.",
        },
        {
          type: "list",
          items: [
            "Does each language have its own address, and does that address always show that language regardless of cookies or browser settings?",
            "Does every language page carry the same hreflang list, including itself, with links in both directions?",
            "Are language codes in standard form (`ko`, `en`, `en-GB`), with no typos like `kr` or `en-UK`?",
            "Does each language page's canonical point to itself?",
            "Which page should be x-default?",
          ],
        },
        {
          type: "p",
          text: "To hand this audit to an AI assistant or polish the request, use the copy-ready AI prompts (Prompts in the top menu, `/en/prompts`). For writing titles and descriptions per language, see [how to write title and description tags](/en/blog/title-description).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Isn't the lang attribute on the html tag enough?",
      a: "Google barely uses `<html lang>` to detect language; it reads the content. Links between translations can only be declared with hreflang. Still set lang correctly, because screen readers and browser translation rely on it.",
    },
    {
      q: "My site is only in one language. Do I need hreflang?",
      a: "No. hreflang only matters when the same content exists in other languages or regions.",
    },
    {
      q: "Do I have to translate every page to use hreflang?",
      a: "No. Link only the pages that actually have translations. Leave single-language pages without hreflang, or list only the languages that really exist.",
    },
    {
      q: "Does every search engine use hreflang?",
      a: "Google and Bing are the main ones to set it up for. Naver focuses on Korean search, so hreflang has little effect there.",
    },
  ],
  related: ["canonical-tag", "sitemap-xml", "title-description"],
  references: [
    {
      title: "Google Search Central: Tell Google about localized versions of your page",
      url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
    },
    {
      title: "Google Search Central: Managing multi-regional and multilingual sites",
      url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
    },
    {
      title: "Google Search Central: How Google crawls locale-adaptive pages",
      url: "https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages",
    },
    { title: "ISO 639 language codes (Library of Congress)", url: "https://www.loc.gov/standards/iso639-2/php/code_list.php" },
  ],
};
