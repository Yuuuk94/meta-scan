"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/ui/atoms/Button";
import { Input } from "@/ui/atoms/Input";
import { AlertCircle, Scan } from "lucide-react";
import { crrUrlKey, heroUrlInputId, urlPattern } from "@/constans";
import { setDocumentCookies } from "@/utils/cookies";
import { trackEvent } from "@/services/analyticsEvents";

export const HeroSection = ({ t }: DefaultPageProps) => {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [isValidUrl, setIsValidUrl] = useState(true);

  // URL validation
  useEffect(() => {
    if (!isValidUrl) {
      setIsValidUrl(url.length > 1 && urlPattern.test(url));
    }
  }, [url, isValidUrl]);

  const handleAnalyze = () => {
    // issue #34 url-input-protocol-ux — validation order per confirmed spec:
    // 1) min-length gate (unchanged regression), 2) reject whitespace,
    // 3) reject a missing "." (TLD-less input like `localhost` stays
    // out of scope / still an error), 4) only then normalize a missing
    // protocol to https:// and re-check against the (now protocol-optional)
    // urlPattern.
    const hasMinLength = url.length > 1;
    const hasWhitespace = /\s/.test(url);
    const hasDot = url.includes(".");

    if (!hasMinLength || hasWhitespace || !hasDot) {
      setIsValidUrl(false);
      return;
    }

    const hasProtocol = /^https?:\/\//.test(url);
    const normalizedUrl = hasProtocol ? url : `https://${url}`;

    if (!urlPattern.test(normalizedUrl)) {
      setIsValidUrl(false);
      return;
    }

    setIsValidUrl(true);
    if (normalizedUrl !== url) {
      // Reflect the normalized value back into the input so the user sees
      // what actually gets scanned, rather than keeping it as an internal
      // variable only.
      setUrl(normalizedUrl);
    }
    setDocumentCookies(crrUrlKey, encodeURI(normalizedUrl));
    // issue #19 analytics-integration — fired at the same point the crrUrl
    // cookie is set / navigation to /request-scan happens (spec-fixed
    // comment). No-ops when GA4 isn't loaded (dev/no consent/rejected).
    trackEvent("scan_requested", { url: normalizedUrl });
    router.push("/request-scan");
  };
  return (
    // Left-aligned — Main-Zine.png has no centering anywhere in the hero
    // (eyebrow/headline/subcopy/input all sit flush left in content-frame).
    <section className="content-frame py-22">
      <span className="text-xs font-bold uppercase tracking-[.1em] text-muted-foreground">
        {t.heroEyebrow}
      </span>

      <h1 className="mt-4 max-w-3xl break-keep font-display text-5xl font-black leading-[0.95] tracking-tight text-foreground sm:text-6xl">
        {t.heroTitleLead}{" "}
        {/* Headline highlight block — this system's signature emphasis
         * treatment instead of color-only or bold-only text (design-system.md
         * §3/§4). */}
        <span className="bg-accent px-2.5 text-accent-foreground">
          {t.heroTitleHighlight}
        </span>{" "}
        {t.heroTitleTail}
      </h1>

      <p className="mt-6 max-w-xl text-base text-foreground-secondary">
        {t.heroSubtitle}
      </p>

      {/* URL Input — hard 2px border, sharp corners, no shadow (design-system.md §4) */}
      <div className="mt-10 max-w-2xl">
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <Input
            id={heroUrlInputId}
            type="url"
            placeholder={t.urlPlaceholder as string}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAnalyze();
            }}
            className="h-16 border-2 sm:h-14 sm:flex-1 border-foreground bg-card px-5 text-base"
          />
          <Button
            onClick={handleAnalyze}
            className="h-14 shrink-0 px-8 text-base hover:bg-accent hover:text-accent-foreground"
          >
            {t.analyzeButton}
            <Scan className="h-4 w-4" />
          </Button>
        </div>

        {!isValidUrl && (
          <div className="mt-3 flex items-center gap-2 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">{t.urlInvalid}</span>
          </div>
        )}
      </div>
    </section>
  );
};
