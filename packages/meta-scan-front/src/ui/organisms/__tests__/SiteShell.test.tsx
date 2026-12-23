import { Suspense, isValidElement, type ReactNode } from "react";
import { SiteShell } from "@/ui/organisms/SiteShell";

jest.mock("next/font/google", () => ({
  Big_Shoulders: () => ({ variable: "bs" }),
  IBM_Plex_Sans: () => ({ variable: "ibm" }),
}));
jest.mock("@/css/globals.css", () => ({}), { virtual: true });
jest.mock("@/dictionaries", () => ({
  getDictionary: async () => ({ cookieConsent: {} }),
}));
jest.mock("@/ui/organisms/RootHeader", () => ({ RootHeader: () => null }));
jest.mock("@/ui/organisms/RootFooter", () => ({ RootFooter: () => null }));
jest.mock("@/ui/organisms/AnalyticsGate", () => ({ AnalyticsGate: () => null }));
jest.mock("@/ui/organisms/AutoAdsScript", () => ({ AutoAdsScript: () => null }));

function containsSuspense(node: ReactNode): boolean {
  if (Array.isArray(node)) return node.some(containsSuspense);
  if (!isValidElement(node)) return false;
  if (node.type === Suspense) return true;
  return containsSuspense((node.props as { children?: ReactNode }).children);
}

// issue #108 — a Suspense around {children} makes the static HTML put the page
// body into <div hidden id="S:0"> streamed in later; non-JS crawlers miss it.
describe("SiteShell", () => {
  it("does not wrap children in Suspense so page content stays inline", async () => {
    const tree = await SiteShell({ lang: "ko", children: <h1>hello</h1> });
    expect(containsSuspense(tree)).toBe(false);
  });
});
