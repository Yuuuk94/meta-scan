import type { Metadata } from "next";
import { siteUrl } from "@/constans";
import { getDictionary } from "@/dictionaries";
import { getPageMetadata } from "@/services/getPageMetadata";
import { toLang } from "@/services/toLang";
import { buildBreadcrumbSchema } from "@/services/buildBlogSchemas";
import { JsonLd } from "@/ui/atoms/JsonLd";
import { PromptCard } from "@/ui/organisms/PromptCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getPageMetadata(lang, "seoPrompts", "/prompts");
}

// issue #103 — copy-ready AI audit prompts. Static (SSG): the locale comes
// from the URL param, never cookies()/headers() (issue #94); the root
// [lang] layout's generateStaticParams enumerates ko/en.
export default async function PromptsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  const t = (await getDictionary(lang)).prompts;

  return (
    <div className="content-frame py-12 sm:py-16">
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-black text-foreground">{t.title}</h1>
        <p className="mt-4 leading-relaxed text-foreground-secondary">{t.intro}</p>

        <section className="mt-8">
          <h2 className="font-display text-xl font-extrabold text-foreground">{t.usage.title}</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-foreground-secondary">
            {t.usage.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>
        <p className="mt-6 border-l-4 border-accent pl-4 text-sm leading-relaxed text-foreground-secondary">
          {t.note}
        </p>
      </div>

      <div className="mt-10 grid max-w-4xl gap-6">
        {t.items.map((item) => (
          <PromptCard key={item.id} lang={lang} item={item} labels={t} />
        ))}
      </div>

      <JsonLd
        data={buildBreadcrumbSchema([
          { name: t.breadcrumbHome, url: `${siteUrl}/${lang}` },
          { name: t.title, url: `${siteUrl}/${lang}/prompts` },
        ])}
      />
    </div>
  );
}
