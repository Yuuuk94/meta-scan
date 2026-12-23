import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
  MobileMenuButton,
  MobileMenuPanel,
  MobileMenuProvider,
} from "@/ui/organisms/MobileMenu";

const hardNavigate = jest.fn();
jest.mock("@/utils/navigation", () => ({
  hardNavigate: (...a: unknown[]) => hardNavigate(...a),
}));
jest.mock("next/navigation", () => ({
  usePathname: () => "/ko/about",
}));
jest.mock("@/ui/organisms/ServiceStatus", () => ({
  ServiceStatus: () => <span>ONLINE</span>,
}));

const t = {
  openMenu: "Open menu",
  closeMenu: "Close menu",
  prompts: "Prompts",
  blog: "Blog",
  menuTheme: "Theme",
  menuLanguage: "Language",
  menuStatus: "Status",
  dark: "Dark",
  light: "Light",
  donateAriaLabel: "Support on Ko-fi",
};

const setup = (lang: "ko" | "en" = "ko") =>
  render(
    <MobileMenuProvider>
      <MobileMenuButton t={t} />
      <MobileMenuPanel lang={lang} t={t} ready="online" />
    </MobileMenuProvider>,
  );

describe("MobileMenu (#107)", () => {
  const prev = process.env.NEXT_PUBLIC_KOFI_URL;
  beforeEach(() => {
    process.env.NEXT_PUBLIC_KOFI_URL = "https://ko-fi.com/test";
    hardNavigate.mockClear();
    document.documentElement.setAttribute("data-theme", "dark");
    document.cookie = "theme=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    window.history.pushState({}, "", "/ko/about?a=1");
  });
  afterAll(() => {
    if (prev === undefined) delete process.env.NEXT_PUBLIC_KOFI_URL;
    else process.env.NEXT_PUBLIC_KOFI_URL = prev;
  });

  it("starts closed with a 44px hamburger wired via aria-controls", () => {
    setup();
    const btn = screen.getByRole("button", { name: "Open menu" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(btn.className).toMatch(/size-11/);
    expect(screen.queryByRole("link", { name: /Prompts/ })).toBeNull();
  });

  it("opens: aria-expanded, label swap, aria-controls matches the panel id", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const btn = screen.getByRole("button", { name: "Close menu" });
    expect(btn).toHaveAttribute("aria-expanded", "true");
    const panel = document.getElementById(btn.getAttribute("aria-controls")!);
    expect(panel).toBeInTheDocument();
  });

  it("lists 01 Prompts, 02 Blog then Theme, Language, Status, Support", () => {
    setup("ko");
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const prompts = screen.getByRole("link", { name: /Prompts/ });
    const blog = screen.getByRole("link", { name: /Blog/ });
    expect(prompts).toHaveAttribute("href", "/ko/prompts");
    expect(blog).toHaveAttribute("href", "/ko/blog");
    expect(prompts).toHaveTextContent("01");
    expect(blog).toHaveTextContent("02");
    for (const label of ["Theme", "Language", "Status"]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    expect(screen.getByText("ONLINE")).toBeInTheDocument();
    const support = screen.getByRole("link", { name: "Support on Ko-fi" });
    expect(support).toHaveAttribute("href", "https://ko-fi.com/test");
  });

  it("hides the support button without NEXT_PUBLIC_KOFI_URL", () => {
    delete process.env.NEXT_PUBLIC_KOFI_URL;
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.queryByRole("link", { name: "Support on Ko-fi" })).toBeNull();
  });

  it("theme segment marks the current theme and switches instantly with a cookie", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Dark" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Light" })).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(screen.getByRole("button", { name: "Light" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.cookie).toContain("theme=light");
    expect(screen.getByRole("button", { name: "Light" })).toHaveAttribute("aria-pressed", "true");
  });

  it("language segment marks current lang; other lang does a full navigation", () => {
    setup("ko");
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "KO" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    expect(hardNavigate).toHaveBeenCalledWith("/en/about?a=1");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("clicking a menu link closes the panel", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByRole("link", { name: /Blog/ }));
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("Esc closes the panel", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
