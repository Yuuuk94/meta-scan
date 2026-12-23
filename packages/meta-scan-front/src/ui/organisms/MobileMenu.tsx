"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, X } from "lucide-react";
import { Button } from "@/ui/atoms/Button";
import { CupIcon } from "@/ui/atoms/CupIcon";
import { ServiceStatus } from "@/ui/organisms/ServiceStatus";
import {
  applyTheme,
  getCurrentTheme,
  switchLanguage,
} from "@/utils/settings";

// issue #107 — below `sm` the header collapses to logo + hamburger; the panel
// is an in-flow accordion under the header row (pushes content, no overlay).
// The server-rendered header composes Provider > row(Button) + Panel, so the
// button and the panel (different DOM spots) share the open state via context.

const PANEL_ID = "mobile-menu-panel";

const MenuContext = createContext<{
  open: boolean;
  setOpen: (v: boolean) => void;
}>({ open: false, setOpen: () => {} });

export const MobileMenuProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <MenuContext.Provider value={{ open, setOpen }}>
      {children}
    </MenuContext.Provider>
  );
};

type Labels = Record<string, string | string[]>;

export const MobileMenuButton = ({ t }: { t: Labels }) => {
  const { open, setOpen } = useContext(MenuContext);
  const Icon = open ? X : Menu;
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={PANEL_ID}
      aria-label={String(open ? t.closeMenu : t.openMenu)}
      onClick={() => setOpen(!open)}
      className={`flex size-11 items-center justify-center border-[1.5px] border-foreground sm:hidden ${
        open ? "bg-foreground text-background" : "bg-background text-foreground"
      }`}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
};

const segment = (selected: boolean) =>
  `h-11 flex-1 text-sm font-bold ${
    selected
      ? "bg-foreground text-background"
      : "bg-background text-foreground"
  }`;

interface PanelProps {
  lang: Language;
  t: Labels;
  ready: ServiceReadyStatus;
}

export const MobileMenuPanel = ({ lang, t, ready }: PanelProps) => {
  const { open, setOpen } = useContext(MenuContext);
  const pathname = usePathname();
  const [theme, setTheme] = useState<string | null>(null);

  useEffect(() => {
    if (open) setTheme(getCurrentTheme());
  }, [open]);

  if (!open) return null;

  const kofi = process.env.NEXT_PUBLIC_KOFI_URL;
  const showSettings = !pathname.includes("/request");
  const links = [
    { n: "01", href: `/${lang}/prompts`, label: t.prompts },
    { n: "02", href: `/${lang}/blog`, label: t.blog },
  ];

  return (
    <div
      id={PANEL_ID}
      className="border-b-4 border-foreground bg-card-paper text-card-paper-foreground sm:hidden"
    >
      <nav>
        {links.map((l) => (
          <Link
            key={l.n}
            href={l.href}
            onClick={() => setOpen(false)}
            className="flex h-[60px] items-center gap-3 border-b-[1.5px] border-border px-4"
          >
            <span className="font-display text-sm font-extrabold text-accent">
              {l.n}
            </span>
            <span className="flex-1 font-display text-2xl font-extrabold">
              {l.label}
            </span>
            <ChevronRight className="size-5" aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <div className="flex flex-col gap-3 p-4">
        {showSettings && (
          <>
            <div className="flex flex-col gap-3">
              <span className="text-[13px] font-bold">{t.menuTheme}</span>
              <div className="flex border-[1.5px] border-foreground">
                {(["dark", "light"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={theme === v}
                    onClick={() => {
                      applyTheme(v);
                      setTheme(v);
                    }}
                    className={segment(theme === v)}
                  >
                    {v === "dark" ? t.dark : t.light}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-[13px] font-bold">{t.menuLanguage}</span>
              <div className="flex border-[1.5px] border-foreground">
                {(["ko", "en"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={lang === v}
                    onClick={() => {
                      if (v !== lang) switchLanguage(pathname, v);
                    }}
                    className={segment(lang === v)}
                  >
                    {v.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold">{t.menuStatus}</span>
          <ServiceStatus ready={ready} />
        </div>
        {kofi && (
          <Button
            asChild
            variant="support"
            className="mt-4 h-12 w-full text-[13px] font-bold tracking-[.04em]"
          >
            <a
              href={kofi}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={String(t.donateAriaLabel)}
            >
              <CupIcon className="size-4" />
              <span>{t.donateAriaLabel}</span>
            </a>
          </Button>
        )}
      </div>
    </div>
  );
};
