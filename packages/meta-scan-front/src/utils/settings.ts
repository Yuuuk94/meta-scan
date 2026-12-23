import { allowLanguages, allowTheme, langKey, themeKey } from "@/constans";
import { setDocumentCookies } from "@/utils/cookies";
import { hardNavigate } from "@/utils/navigation";

// Shared by ToggleSetting (desktop header) and MobileMenu (#107).

export const getCurrentTheme = () =>
  document.documentElement.getAttribute("data-theme");

export const applyTheme = (next: string) => {
  document.documentElement.setAttribute("data-theme", next);
  setDocumentCookies(themeKey, next);
};

export const nextTheme = () =>
  allowTheme.filter((a) => a != getCurrentTheme())[0];

export const otherLanguage = (lang: string) =>
  allowLanguages.filter((a) => a != lang)[0];

// window.location (not useSearchParams) — that hook would force a
// Suspense/CSR bailout in the statically rendered header (issue #94).
// issue #106 — full navigation, not router.push: a client-side ko<->en
// transition re-renders <html> without data-theme (inline script won't re-run).
export const switchLanguage = (pathname: string, next: string) => {
  setDocumentCookies(langKey, next);
  const segments = pathname.split("/");
  segments[1] = next;
  hardNavigate(segments.join("/") + window.location.search);
};
