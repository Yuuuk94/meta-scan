import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

jest.mock("server-only", () => ({}));
jest.mock("@/ui/molecules/ToggleSetting", () => ({ ToggleSetting: () => null }));
jest.mock("./ServiceStatus", () => ({ ServiceStatus: () => null }));

import { RootHeader } from "@/ui/organisms/RootHeader";

const renderHeader = async (lang: "ko" | "en") =>
  render(
    await RootHeader({ lang, ready: "ready" } as unknown as Parameters<typeof RootHeader>[0]),
  );

describe("RootHeader menu labels (#98)", () => {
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
});
