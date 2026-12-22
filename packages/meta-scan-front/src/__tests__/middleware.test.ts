/** @jest-environment node */
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";

const run = (path: string, cookie?: string) =>
  middleware(
    new NextRequest(`http://localhost:3000${path}`, {
      headers: cookie ? { cookie } : {},
    }),
  );

// NextResponse.next({request:{headers}}) surfaces overridden request headers
// as `x-middleware-request-<name>` on the response.
const forwarded = (res: Response) => res.headers.get("x-middleware-request-x-locale");

describe("middleware locale forwarding (issue #64)", () => {
  it("forwards the URL locale even when the lang cookie says otherwise", () => {
    expect(forwarded(run("/en", "lang=ko"))).toBe("en");
    expect(forwarded(run("/ko/privacy", "lang=en"))).toBe("ko");
  });

  it("does not forward a locale for bare / (cookie decides there)", () => {
    expect(forwarded(run("/", "lang=en"))).toBeNull();
  });

  // issue #94 / #57 — bare "/" must stay a 200 for visitors without an
  // explicit English preference (link-preview crawlers like KakaoTalk don't
  // follow redirects), and its canonical must not depend on the visitor:
  // only an explicit `lang=en` cookie is sent to /en; everyone else gets /ko.
  describe('bare "/"', () => {
    const rewriteTarget = (res: Response) => res.headers.get("x-middleware-rewrite");

    it("rewrites to /ko with no cookie (200, not a redirect)", () => {
      const res = run("/");
      expect(res.status).toBe(200);
      expect(res.headers.get("location")).toBeNull();
      expect(rewriteTarget(res)).toBe("http://localhost:3000/ko");
    });

    it("ignores Accept-Language (crawlers/previews) and still rewrites to /ko", () => {
      const res = middleware(
        new NextRequest("http://localhost:3000/", {
          headers: { "accept-language": "en,ko;q=0.5" },
        }),
      );
      expect(res.status).toBe(200);
      expect(rewriteTarget(res)).toBe("http://localhost:3000/ko");
    });

    it("rewrites to /ko for lang=ko", () => {
      expect(rewriteTarget(run("/", "lang=ko"))).toBe("http://localhost:3000/ko");
    });

    it("redirects (307) to /en for an explicit lang=en cookie", () => {
      const res = run("/", "lang=en");
      expect(res.status).toBe(307);
      expect(res.headers.get("location")).toBe("http://localhost:3000/en");
    });
  });

  it("still redirects prefix-less paths using the cookie", () => {
    const res = run("/privacy", "lang=en");
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://localhost:3000/en/privacy");
  });
});
