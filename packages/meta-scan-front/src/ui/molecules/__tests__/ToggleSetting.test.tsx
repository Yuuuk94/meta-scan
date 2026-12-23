import { fireEvent, render, screen } from "@testing-library/react";
import { ToggleSetting } from "@/ui/molecules/ToggleSetting";

const push = jest.fn();
const refresh = jest.fn();
const hardNavigate = jest.fn();
// jsdom's window.location.assign is not mockable, so the full navigation sits
// behind this tiny seam.
jest.mock("@/utils/navigation", () => ({
  hardNavigate: (...a: unknown[]) => hardNavigate(...a),
}));
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push, refresh }),
  usePathname: () => "/ko/about",
  useSearchParams: () => new URLSearchParams(),
}));

// issue #94 — theme is no longer a server-rendered prop; the toggle reads and
// flips the live <html data-theme> attribute set by the inline head script.
describe("ToggleSetting (issue #94)", () => {
  const t = { toggleLanguage: "EN" };

  beforeEach(() => {
    document.cookie = "theme=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  });

  it("flips dark -> light -> dark on the document and persists the cookie", () => {
    document.documentElement.setAttribute("data-theme", "dark");
    render(<ToggleSetting lang="ko" t={t} />);
    const [themeButton] = screen.getAllByRole("button");

    fireEvent.click(themeButton);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.cookie).toContain("theme=light");

    fireEvent.click(themeButton);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(document.cookie).toContain("theme=dark");
  });
});

// issue #106 — a client-side ko<->en push re-renders <html> without data-theme
// (the inline head script does not re-run). Switching language must be a full
// navigation so the script runs again.
describe("ToggleSetting language switch (issue #106)", () => {
  const t = { toggleLanguage: "EN" };

  beforeEach(() => {
    push.mockClear();
    refresh.mockClear();
    hardNavigate.mockClear();
    window.history.pushState({}, "", "/ko/about?a=1");
  });

  it("does a full navigation to the swapped-locale path, keeping search params", () => {
    document.documentElement.setAttribute("data-theme", "dark");
    render(<ToggleSetting lang="ko" t={t} />);
    const buttons = screen.getAllByRole("button");

    fireEvent.click(buttons[1]);

    expect(hardNavigate).toHaveBeenCalledWith("/en/about?a=1");
    expect(push).not.toHaveBeenCalled();
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });
});
