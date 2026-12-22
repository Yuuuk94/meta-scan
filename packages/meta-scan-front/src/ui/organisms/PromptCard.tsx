"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/ui/atoms/Button";
import { trackEvent } from "@/services/analyticsEvents";

// issue #103 — one copy-ready AI prompt with its explanation. Copy and the
// scan CTA are the only client-side parts; copy stays static HTML otherwise.
export interface PromptItem {
  id: string;
  title: string;
  what: string;
  why: string;
  how: string;
  body: string;
}

export interface PromptLabels {
  labels: { what: string; why: string; how: string; prompt: string };
  copy: string;
  copied: string;
  scanCta: string;
}

interface PromptCardProps {
  lang: Language;
  item: PromptItem;
  labels: PromptLabels;
}

export const PromptCard = ({ lang, item, labels }: PromptCardProps) => {
  const [copied, setCopied] = useState(false);
  const l = labels.labels;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.body);
    } catch {
      return;
    }
    setCopied(true);
    trackEvent("prompt_copied", { prompt_id: item.id });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article id={item.id} className="border-[1.5px] border-foreground bg-background p-6">
      <h2 className="font-display text-2xl font-extrabold text-foreground">{item.title}</h2>
      <dl className="mt-4 space-y-4">
        {(
          [
            [l.what, item.what],
            [l.why, item.why],
            [l.how, item.how],
          ] as const
        ).map(([label, text]) => (
          <div key={label}>
            <dt className="text-sm font-bold text-accent">{label}</dt>
            <dd className="mt-1 leading-relaxed text-foreground-secondary">{text}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 text-sm font-bold text-foreground">{l.prompt}</p>
      <pre className="mt-2 max-h-80 overflow-auto whitespace-pre-wrap border-[1.5px] border-border bg-secondary p-4 text-sm leading-relaxed text-foreground">
        {item.body}
      </pre>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button type="button" variant="default" onClick={onCopy} aria-live="polite">
          {copied ? labels.copied : labels.copy}
        </Button>
        <Link
          href={`/${lang}`}
          onClick={() => trackEvent("prompt_scan_cta", { prompt_id: item.id })}
          className="text-sm font-bold text-foreground underline hover:text-accent"
        >
          {labels.scanCta}
        </Link>
      </div>
    </article>
  );
};
