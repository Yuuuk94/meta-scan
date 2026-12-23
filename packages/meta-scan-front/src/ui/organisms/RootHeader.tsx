import { getDictionary } from "@/dictionaries";
import { ToggleSetting } from "@/ui/molecules/ToggleSetting";
import { DonateButton } from "@/ui/molecules/DonateButton";
import { ServiceStatus } from "./ServiceStatus";
import Link from "next/link";
import {
  MobileMenuButton,
  MobileMenuPanel,
  MobileMenuProvider,
} from "./MobileMenu";

interface RootHeaderProps extends DefaultProps {
  ready: ServiceReadyStatus;
}

export const RootHeader = async ({ lang, ready }: RootHeaderProps) => {
  const t = (await getDictionary(lang)).head;

  return (
    // 4px solid Ink boundary, no shadow/blur (design-system.md §5: "헤더/푸터는 굵은
    // 룰... 그림자로 뜨는 느낌 없음"). Sticky + backdrop-blur read as a floating glass
    // panel (glassmorphism, explicitly banned in §7) — dropped in favor of a flat,
    // opaque bar that sits on the page like the rest of this system.
    <MobileMenuProvider>
      <header className="sticky top-0 z-50 border-b-4 border-foreground bg-background">
        {/* 80px desktop / 64px mobile per the Mobile artboards (zine-index intake §2.2) — the
         * fixed h-16/h-20 row height carries this rather than py-*, since the design pins an
         * exact header height, not just a padding value. */}
        <div className="content-frame flex h-16 items-center justify-between sm:h-20">
          {/* Wordmark only — the reference design (Main-Zine.png) has no logo icon
           * next to "META—SCAN", just the text. The wireframe's circular
           * placeholder is on the opposite (right) side of the header, unrelated
           * to the logo, and isn't a real feature yet (no user accounts) — not
           * fabricated here. */}
          <Link href={`/`}>
            <p className="font-display text-base font-black uppercase leading-none tracking-tight text-foreground sm:text-lg">
              {t.title}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{t.subtitle}</p>
          </Link>

          <MobileMenuButton t={t} />
          <div data-desktop-nav className="hidden items-center gap-2 sm:flex">
            {/* issue #103 — copy-ready AI audit prompts. */}
            <Link
              href={`/${lang}/prompts`}
              className="mr-2 hidden text-sm font-bold text-foreground hover:text-accent sm:inline"
            >
              {t.prompts}
            </Link>
            {/* issue #76 — site blog entry point (crawl path + readers). */}
            <Link
              href={`/${lang}/blog`}
              className="mr-2 hidden text-sm font-bold text-foreground hover:text-accent sm:inline"
            >
              {t.blog}
            </Link>
            <ToggleSetting lang={lang} t={t} />
            <ServiceStatus ready={ready} />
            {/* extra space so the Ko-fi button doesn't crowd the status label */}
            <div className="ml-3 flex">
              <DonateButton label={t.donate} ariaLabel={t.donateAriaLabel} />
            </div>
          </div>
        </div>
        <MobileMenuPanel lang={lang} t={t} ready={ready} />
      </header>
    </MobileMenuProvider>
  );
};
