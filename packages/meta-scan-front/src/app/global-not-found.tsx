import { defaultLang } from "@/constans";
import { getDictionary } from "@/dictionaries";
import { NotFoundContent } from "@/ui/organisms/NotFoundContent";
import { SiteShell } from "@/ui/organisms/SiteShell";

// issue #94 — unmatched paths with no locale segment (e.g. /foo.txt) render
// this instead of Next's bare default 404. The locale falls back to the
// default one; <NotFoundContent> picks the real one from the URL if present.
export default async function GlobalNotFound() {
  const [ko, en] = await Promise.all([getDictionary("ko"), getDictionary("en")]);
  return SiteShell({
    lang: defaultLang,
    children: <NotFoundContent copy={{ ko: ko.notFound, en: en.notFound }} />,
  });
}
