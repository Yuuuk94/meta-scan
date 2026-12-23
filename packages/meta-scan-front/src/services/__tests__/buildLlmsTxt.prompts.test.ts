import { buildLlmsTxt } from "@/services/buildLlmsTxt";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";

// issue #110
describe("llms.txt prompts entries", () => {
  const txt = buildLlmsTxt({ siteUrl: "https://x.test", posts: [] });
  it.each(["ko", "en"])("lists /%s/prompts", (l) => {
    expect(txt).toContain(`](https://x.test/${l}/prompts)`);
  });
});

describe("about meta description length", () => {
  it.each([
    ["en", en],
    ["ko", ko],
  ])("%s is 70-160 chars", (_l, d) => {
    const len = d.seo.seoAbout.description.length;
    expect(len).toBeGreaterThanOrEqual(70);
    expect(len).toBeLessThanOrEqual(160);
  });
});
