import { render, screen } from "@testing-library/react";
import NotFound from "@/app/[lang]/not-found";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";

jest.mock("server-only", () => ({}));
// issue #94 — the segment not-found element is part of every page's tree in
// the [lang] layout; if it reads cookies()/headers() every page silently
// falls back to per-request rendering (found via `next build` output).
jest.mock("next/headers", () => ({
  cookies: () => {
    throw new Error("cookies() used — would make every page dynamic");
  },
  headers: () => {
    throw new Error("headers() used — would make every page dynamic");
  },
}));
let mockPath = "/en/nope";
jest.mock("next/navigation", () => ({ usePathname: () => mockPath }));

describe("[lang] not-found (issue #94)", () => {
  it("renders English on an /en URL without cookies()/headers()", async () => {
    mockPath = "/en/nope";
    render(await NotFound());
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(en.notFound.title);
  });

  it("renders Korean on a /ko URL", async () => {
    mockPath = "/ko/nope";
    render(await NotFound());
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(ko.notFound.title);
  });
});
