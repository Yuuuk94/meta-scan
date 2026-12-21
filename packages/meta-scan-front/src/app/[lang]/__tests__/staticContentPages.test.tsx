import { render } from "@testing-library/react";
import LangLayout from "@/app/[lang]/layout";
import HomePage from "@/app/[lang]/page";
import AboutPage from "@/app/[lang]/about/page";
import PrivacyPage from "@/app/[lang]/privacy/page";
import TermsPage from "@/app/[lang]/terms/page";
import BlogIndexPage from "@/app/[lang]/blog/page";
import BlogPostPage from "@/app/[lang]/blog/[slug]/page";
import en from "@/dictionaries/en.json";
import { getPosts } from "@/services/blogPosts";

jest.mock("server-only", () => ({}));
// issue #94 — any cookies()/headers() read opts the whole route into dynamic
// rendering. Content pages must never touch them.
jest.mock("next/headers", () => ({
  cookies: () => {
    throw new Error("cookies() used — route would be dynamic");
  },
  headers: () => {
    throw new Error("headers() used — route would be dynamic");
  },
}));
jest.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }),
  usePathname: () => "/en",
  useSearchParams: () => new URLSearchParams(),
}));

const params = <T extends object>(lang: string, extra?: T) => ({
  params: Promise.resolve({ lang, ...extra } as { lang: string } & T),
});

describe("content pages are static-renderable (issue #94)", () => {
  const slug = getPosts("en")[0].slug;

  it.each([
    ["home", () => HomePage(params("en"))],
    ["about", () => AboutPage(params("en"))],
    ["privacy", () => PrivacyPage(params("en"))],
    ["terms", () => TermsPage(params("en"))],
    ["blog index", () => BlogIndexPage(params("en"))],
    ["blog post", () => BlogPostPage(params("en", { slug }))],
  ])("%s renders without cookies()/headers()", async (_n, call) => {
    await expect(call()).resolves.toBeTruthy();
  });

  it("renders the locale from the URL param, not cookies", async () => {
    const { container } = render(await AboutPage(params("en")));
    expect(container.querySelector("h1")?.textContent).toBe(en.about.title);
  });

  describe("[lang] root layout", () => {
    it("sets <html lang> from the URL param without cookies()/headers()", async () => {
      const el = await LangLayout({ children: null, ...params("en") });
      expect(el.type).toBe("html");
      expect(el.props.lang).toBe("en");
    });

    it("carries the inline theme script in <head>", async () => {
      const el = await LangLayout({ children: null, ...params("ko") });
      const kids = [el.props.children].flat();
      const head = kids.find((k: { type?: string }) => k?.type === "head");
      expect(head).toBeDefined();
      expect(JSON.stringify(head)).toContain("data-theme");
    });
  });
});
