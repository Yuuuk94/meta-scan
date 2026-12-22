"use client";
import { usePathname } from "next/navigation";
import { Languages, Moon, Sun } from "lucide-react";
import { Button } from "@/ui/atoms/Button";
import { allowLanguages, allowTheme, langKey, themeKey } from "@/constans";
import { setDocumentCookies } from "@/utils/cookies";
import { hardNavigate } from "@/utils/navigation";

// issue #94 — the theme is not a server prop anymore (static pages): the icon
// swaps via the `dark:` variant and the toggle reads the live <html data-theme>.
export const ToggleSetting = ({ lang, t }: DefaultPageProps) => {
  const pathname = usePathname();

  const setTheme = () => {
    if (pathname.includes("/request")) return;
    const current = document.documentElement.getAttribute("data-theme");
    const next = allowTheme.filter((a) => a != current)[0];
    document.documentElement.setAttribute("data-theme", next);
    setDocumentCookies(themeKey, next);
  };

  const setLang = () => {
    if (pathname.includes("/request")) return;
    const next = allowLanguages.filter((a) => a != lang)[0];
    setDocumentCookies(langKey, next);
    const segments = pathname.split("/");
    segments[1] = next;
    // window.location (not useSearchParams) — that hook would force a
    // Suspense/CSR bailout in the statically rendered header (issue #94).
    // issue #106 — full navigation, not router.push: a client-side ko<->en
    // transition re-renders <html> without data-theme (inline script won't re-run).
    hardNavigate(segments.join("/") + window.location.search);
  };

  if (pathname.includes("/request")) return;

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={setTheme}
        className="text-muted-foreground hover:text-foreground"
      >
        <Sun className="hidden h-4 w-4 dark:block" />
        <Moon className="h-4 w-4 dark:hidden" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={setLang}
        className="text-muted-foreground hover:text-foreground"
      >
        <Languages className="h-4 w-4" />
        {t.toggleLanguage}
      </Button>
    </>
  );
};
