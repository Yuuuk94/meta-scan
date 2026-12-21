import GlobalNotFound from "@/app/global-not-found";
import nextConfig from "../../../next.config";
import { RootHeader } from "@/ui/organisms/RootHeader";
import { RootFooter } from "@/ui/organisms/RootFooter";
import { NotFoundContent } from "@/ui/organisms/NotFoundContent";

jest.mock("server-only", () => ({}));
jest.mock("next/navigation", () => ({
  usePathname: () => "/foo.txt",
  useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }),
}));

type El = { type?: unknown; props?: { children?: unknown; lang?: string } };
const has = (node: unknown, type: unknown): boolean => {
  if (!node || typeof node !== "object") return false;
  const el = node as El;
  if (el.type === type) return true;
  return [el.props?.children].flat().some((c) => has(c, type));
};

// issue #94 — the root layout moved under [lang], so a path with no locale
// segment that matches nothing (e.g. /foo.txt: dotted, skipped by middleware)
// fell to Next's bare default 404 (no header/footer/styles). A global
// not-found (its own <html>, as Next requires without a top-level layout)
// restores the site chrome while keeping the 404 status.
describe("global not-found (issue #94)", () => {
  it("is enabled in next.config", () => {
    expect(nextConfig.experimental?.globalNotFound).toBe(true);
  });

  it("renders its own <html lang> with the site header, footer and message", async () => {
    const el = (await GlobalNotFound()) as unknown as El;
    expect(el.type).toBe("html");
    expect(el.props?.lang).toBe("ko");
    expect(has(el, RootHeader)).toBe(true);
    expect(has(el, RootFooter)).toBe(true);
    expect(has(el, NotFoundContent)).toBe(true);
  });
});
