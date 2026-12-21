import { fireEvent, render, screen } from "@testing-library/react";
import { ToggleSetting } from "@/ui/molecules/ToggleSetting";

const push = jest.fn();
const refresh = jest.fn();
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
