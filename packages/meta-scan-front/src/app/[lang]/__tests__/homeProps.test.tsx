import HomePage from "@/app/[lang]/page";
import { HeroSection } from "@/ui/organisms/HeroSection";
import { ProcessSection } from "@/ui/organisms/ProcessSection";

jest.mock("server-only", () => ({}));
jest.mock("next/navigation", () => ({ useRouter: () => ({ push: jest.fn() }) }));

type El = { type?: unknown; props?: { children?: unknown; t?: unknown } };
const find = (node: unknown, type: unknown): El | undefined => {
  if (!node || typeof node !== "object") return undefined;
  const el = node as El;
  if (el.type === type) return el;
  for (const c of [el.props?.children].flat()) {
    const hit = find(c, type);
    if (hit) return hit;
  }
  return undefined;
};

// issue #94 — in `next dev`, handing the very same dictionary object to a
// client component (HeroSection) and a server component (ProcessSection)
// made React Flight leave a boundary pending forever, so GET /ko never
// finished. The server section must get its own copy.
describe("home page dictionary props (issue #94, dev hang)", () => {
  it("does not share one `t` object between client and server sections", async () => {
    const tree = await HomePage({ params: Promise.resolve({ lang: "ko" }) });
    const hero = find(tree, HeroSection);
    const process = find(tree, ProcessSection);
    expect(hero?.props?.t).toBeDefined();
    expect(process?.props?.t).toBeDefined();
    expect(process?.props?.t).not.toBe(hero?.props?.t);
    expect(process?.props?.t).toEqual(hero?.props?.t);
  });
});
