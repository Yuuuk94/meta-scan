import { allowLanguages, defaultLang } from "@/constans";

// issue #94 — locale comes from the URL [lang] param (not cookies/headers) so
// content pages stay statically renderable. Unknown values are already 404'd
// by the [lang] layout; the fallback just keeps the type honest.
export const toLang = (raw: string): Language =>
  (allowLanguages.includes(raw) ? raw : defaultLang) as Language;
