"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/ui/atoms/Button";
import { allowLanguages, defaultLang } from "@/constans";

type NotFoundCopy = { title: string; description: string; action: string };

// issue #94 — locale is read from the URL on the client instead of from
// cookies()/headers() on the server, which would drag every statically
// rendered page into per-request rendering (the not-found element is part of
// each page's tree). Both locales' copy is passed in by the server wrapper.
export const NotFoundContent = ({
  copy,
}: {
  copy: Record<Language, NotFoundCopy>;
}) => {
  const first = usePathname()?.split("/")[1] ?? "";
  const lang = (allowLanguages.includes(first) ? first : defaultLang) as Language;
  const t = copy[lang];

  return (
    <div className="content-frame flex flex-col items-center justify-center gap-4 py-16 text-center sm:py-28">
      <span className="font-display text-[4.75rem] font-black leading-none text-accent sm:text-[7rem]">
        404
      </span>
      <h2 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
        {t.title}
      </h2>
      <p className="max-w-sm text-foreground-secondary">{t.description}</p>

      <Button asChild size="lg" className="mt-3 px-8">
        <Link href={`/${lang}`}>{t.action}</Link>
      </Button>
    </div>
  );
};
