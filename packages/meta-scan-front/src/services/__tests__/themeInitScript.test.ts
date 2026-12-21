import { themeInitScript } from "@/services/themeInitScript";

// issue #94 — the theme is applied in the browser by a tiny inline <head>
// script (not by reading the theme cookie during SSR), so content pages can
// be statically generated without a first-paint theme flash.
const run = () => new Function(themeInitScript)();

describe("themeInitScript (issue #94)", () => {
  beforeEach(() => {
    document.documentElement.removeAttribute("data-theme");
    document.cookie = "theme=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  });

  it("applies a stored dark theme", () => {
    document.cookie = "theme=dark; path=/";
    run();
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("applies a stored light theme", () => {
    document.cookie = "theme=light; path=/";
    run();
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("falls back to the default (dark) with no cookie or an invalid one", () => {
    run();
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    document.cookie = "theme=neon; path=/";
    run();
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });
});
