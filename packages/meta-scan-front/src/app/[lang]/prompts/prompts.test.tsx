import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import PromptsPage, {
  generateMetadata,
} from "@/app/[lang]/prompts/page";
import { PromptCard } from "@/ui/organisms/PromptCard";
import { trackEvent } from "@/services/analyticsEvents";

jest.mock("server-only", () => ({}));
jest.mock("next/headers", () => ({
  cookies: () => {
    throw new Error("cookies() used — route would be dynamic");
  },
  headers: () => {
    throw new Error("headers() used — route would be dynamic");
  },
}));
jest.mock("@/services/analyticsEvents", () => ({ trackEvent: jest.fn() }));

const params = (lang: string) => ({ params: Promise.resolve({ lang }) });

describe.each([
  ["ko", ko],
  ["en", en],
] as const)("prompts dictionary (%s)", (_lang, dict) => {
  const items = dict.prompts.items;

  it("has 7 substantive prompts", () => {
    expect(items).toHaveLength(7);
    for (const it of items) {
      expect(it.id).toBeTruthy();
      expect(it.title).toBeTruthy();
      expect(it.what.length).toBeGreaterThan(40);
      expect(it.why.length).toBeGreaterThan(40);
      expect(it.how.length).toBeGreaterThan(40);
      expect(it.body.length).toBeGreaterThan(200);
    }
    expect(new Set(items.map((i) => i.id)).size).toBe(7);
  });

  it("each body has {URL}, a page-source fallback and the meta-scan.biz pointer", () => {
    for (const it of items) {
      expect(it.body).toContain("{URL}");
      expect(it.body).toMatch(/소스|source/i);
      expect(it.body.trimEnd()).toMatch(/https:\/\/meta-scan\.biz/);
      expect(it.body).toMatch(/Lighthouse/);
    }
  });
});

describe("/[lang]/prompts page (static)", () => {
  it("head label is English Prompts in both locales", () => {
    expect(ko.head.prompts).toBe("Prompts");
    expect(en.head.prompts).toBe("Prompts");
  });

  it("renders 7 items with all sections without cookies()/headers()", async () => {
    const { container } = render(await PromptsPage(params("en")));
    expect(container.querySelector("h1")?.textContent).toBe(en.prompts.title);
    expect(container.querySelectorAll("article")).toHaveLength(7);
    expect(screen.getAllByRole("button", { name: en.prompts.copy })).toHaveLength(7);
    expect(screen.getAllByRole("link", { name: en.prompts.scanCta })).toHaveLength(7);
  });

  it("generateMetadata gives canonical + ko/en hreflang", async () => {
    const md = await generateMetadata(params("ko"));
    expect(md.title).toBe(ko.seo.seoPrompts.title);
    expect(md.alternates?.canonical).toMatch(/\/ko\/prompts$/);
    const langs = md.alternates?.languages as Record<string, string>;
    expect(langs.ko).toMatch(/\/ko\/prompts$/);
    expect(langs.en).toMatch(/\/en\/prompts$/);
  });
});

describe("PromptCard", () => {
  const props = {
    lang: "en" as const,
    item: en.prompts.items[0],
    labels: en.prompts,
  };

  it("copy: writes body to clipboard, shows Copied, tracks prompt_copied", async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<PromptCard {...props} />);
    fireEvent.click(screen.getByRole("button", { name: en.prompts.copy }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: en.prompts.copied })).toBeInTheDocument(),
    );
    expect(writeText).toHaveBeenCalledWith(props.item.body);
    expect(trackEvent).toHaveBeenCalledWith("prompt_copied", { prompt_id: props.item.id });
  });

  it("scan CTA links to the main page and tracks prompt_scan_cta", () => {
    render(<PromptCard {...props} />);
    const link = screen.getByRole("link", { name: en.prompts.scanCta });
    expect(link).toHaveAttribute("href", "/en");
    fireEvent.click(link);
    expect(trackEvent).toHaveBeenCalledWith("prompt_scan_cta", { prompt_id: props.item.id });
  });
});
