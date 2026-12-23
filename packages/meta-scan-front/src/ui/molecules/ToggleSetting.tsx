"use client";
import { usePathname } from "next/navigation";
import { Languages, Moon, Sun } from "lucide-react";
import { Button } from "@/ui/atoms/Button";
import {
  applyTheme,
  nextTheme,
  otherLanguage,
  switchLanguage,
} from "@/utils/settings";

// issue #94 — the theme is not a server prop anymore (static pages): the icon
// swaps via the `dark:` variant and the toggle reads the live <html data-theme>.
export const ToggleSetting = ({ lang, t }: DefaultPageProps) => {
  const pathname = usePathname();

  const setTheme = () => {
    if (pathname.includes("/request")) return;
    applyTheme(nextTheme());
  };

  const setLang = () => {
    if (pathname.includes("/request")) return;
    switchLanguage(pathname, otherLanguage(lang));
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
