"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { gallerySlugs } from "@/lib/content/galleries";
import { LanguageSwitcher } from "./language-switcher";
import s from "@/components/site/site.module.css";

/* שם, "צילומים" שנפתח לסוגי הצילום, עבודות, עליי, שפה, וכפתור קביעה.
   התפריטים הם <details> רגילים: עובדים בלי JS. כאן רק הסגירה (לחיצה בחוץ, בחירה, Esc). */
export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const t = dict.nav;

  useEffect(() => {
    const close = (e: Event) => {
      const esc = e instanceof KeyboardEvent;
      if (esc && e.key !== "Escape") return;
      ref.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((d) => {
        const target = e.target as Element;
        if (!esc && d.contains(target) && !target.closest("a, button")) return;
        d.open = false;
        if (esc) d.querySelector("summary")?.focus();
      });
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const link = (path: string, label: string, className = s.item) => {
    const href = `/${lang}${path}`;
    return (
      <Link href={href} className={className} aria-current={pathname === href ? "page" : undefined}>
        {label}
      </Link>
    );
  };
  const kinds = (className?: string) =>
    gallerySlugs.map((slug) => (
      <li key={slug}>{link(`/galleries/${slug}`, dict.galleries.categories[slug].title, className)}</li>
    ));

  return (
    <header className={s.top} ref={ref}>
      <div className={`${s.wrap} ${s.topRow}`}>
        <Link href={`/${lang}`} className={s.mark}>
          {dict.meta.siteName}
        </Link>
        <div className={s.topEnd}>
          <nav aria-label={t.label} className={s.navDesk}>
            <details className={s.menu}>
              <summary className={s.item}>
                {t.shoots}
                <ChevronDown className={s.chev} size={16} aria-hidden />
              </summary>
              <ul className={s.drop}>{kinds()}</ul>
            </details>
            {link("/galleries", t.galleries)}
            {link("/about", t.about)}
            <LanguageSwitcher lang={lang} className={s.item} />
          </nav>
          <a className={s.btn} href={`/${lang}/contact`} data-book="">
            {t.book}
          </a>
          <nav aria-label={t.label} className={s.navMob}>
            <details className={s.menu}>
              <summary className={s.item}>
                <Menu size={26} aria-hidden />
                <span className="sr-only">{t.menu}</span>
              </summary>
              <ul className={s.drop}>
                {kinds("")}
                <li className={s.gap}>{link("/galleries", t.galleries, "")}</li>
                <li>{link("/about", t.about, "")}</li>
                <li className={s.gap}>{link("/client-gallery", t.clientArea, s.minor)}</li>
                <li>{link("/contact", t.contact, s.minor)}</li>
                <li>
                  <button
                    type="button"
                    className={s.minor}
                    onClick={() => document.querySelector<HTMLElement>("[data-chat-fab]")?.click()}
                  >
                    {dict.chat.title}
                  </button>
                </li>
                <li>
                  <LanguageSwitcher lang={lang} className={s.minor} />
                </li>
              </ul>
            </details>
          </nav>
        </div>
      </div>
    </header>
  );
}
