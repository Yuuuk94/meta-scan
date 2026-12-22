import * as scan from "@/app/[lang]/scan/page";
import * as requestScan from "@/app/[lang]/request-scan/page";

jest.mock("server-only", () => ({}));
jest.mock("next/headers", () => ({
  cookies: async () => ({ get: () => undefined }),
  headers: async () => ({ get: () => null }),
}));

// issue #94 — the root layout is static now (generateStaticParams), so the
// cookie-driven tool pages must opt out explicitly. Otherwise `next build`
// would bake the no-cookie "no URL requested" state into static HTML.
describe("cookie-driven tool pages stay dynamic (issue #94)", () => {
  it.each([
    ["scan", scan],
    ["request-scan", requestScan],
  ])("%s is force-dynamic", (_n, mod) => {
    expect((mod as { dynamic?: string }).dynamic).toBe("force-dynamic");
  });
});
