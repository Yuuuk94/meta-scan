import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

jest.mock("server-only", () => ({}));
jest.mock("@/ui/molecules/ToggleSetting", () => ({ ToggleSetting: () => null }));
jest.mock("./ServiceStatus", () => ({ ServiceStatus: () => null }));
jest.mock("next/navigation", () => ({ usePathname: () => "/en" }));

import { RootHeader } from "@/ui/organisms/RootHeader";

const renderHeader = async (lang: "ko" | "en") =>
  render(
    await RootHeader({ lang, ready: "ready" } as unknown as Parameters<typeof RootHeader>[0]),
  );

describe("RootHeader menu labels (#98)", () => {
  // DonateButton renders nothing without this; CI has no .env, so set it here.
  const prev = process.env.NEXT_PUBLIC_KOFI_URL;
  beforeAll(() => {
    process.env.NEXT_PUBLIC_KOFI_URL = "https://ko-fi.com/test";
  });
  afterAll(() => {
    if (prev === undefined) delete process.env.NEXT_PUBLIC_KOFI_URL;
    else process.env.NEXT_PUBLIC_KOFI_URL = prev;
  });

  it("ko: blog/donate are English, aria-label matches the visible text", async () => {
    await renderHeader("ko");
    expect(screen.getByRole("link", { name: "Blog" })).toBeInTheDocument();
    expect(screen.getByText("Support")).toBeInTheDocument();
    expect(screen.getByLabelText("Support on Ko-fi")).toBeInTheDocument();
  });

  it("en: unchanged", async () => {
    await renderHeader("en");
    expect(screen.getByRole("link", { name: "Blog" })).toBeInTheDocument();
    expect(screen.getByText("Support")).toBeInTheDocument();
    expect(screen.getByLabelText("Support on Ko-fi")).toBeInTheDocument();
  });

  it.each(["ko", "en"] as const)("%s: Prompts link goes to /%s/prompts (#103)", async (lang) => {
    await renderHeader(lang);
    expect(screen.getByRole("link", { name: "Prompts" })).toHaveAttribute(
      "href",
      `/${lang}/prompts`,
    );
  });

  it("Prompts link comes before Blog (#106)", async () => {
    await renderHeader("en");
    const prompts = screen.getByRole("link", { name: "Prompts" });
    const blog = screen.getByRole("link", { name: "Blog" });
    expect(
      prompts.compareDocumentPosition(blog) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});

describe("RootHeader mobile menu (#107)", () => {
  it("desktop controls are hidden below sm and a hamburger is present", async () => {
    const { container } = await renderHeader("en");
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
    const desktop = container.querySelector("[data-desktop-nav]");
    expect(desktop).toHaveClass("hidden", "sm:flex");
  });
});
