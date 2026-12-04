"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { LanguageSwitcher } from "./language-switcher";
import s from "@/components/site/site.module.css";

/* הדר שקט בזרימת הדף (לא צף): שם + "צילום ושיווק", קישורים, החלפת שפה.
   בטלפון: שורה לשם ולשפה, שורה לקישורים. נכנס ב-375px בעברית ובאנגלית. */
export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const links = [
    { href: `/${lang}/sessions`, label: dict.nav.sessions },
    { href: `/${lang}/business`, label: dict.nav.business },
    { href: `/${lang}/galleries`, label: dict.nav.galleries },
    { href: `/${lang}/about`, label: dict.nav.about },
  ];
  const item = (l: { href: string; label: string }) => (
    <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
      {l.label}
    </Link>
  );

  return (
    <header className={s.top}>
      <div className={s.topRow}>
        <Link href={`/${lang}`} className={s.mark}>
          <span className={s.markName}>{dict.meta.siteName}</span>
          <span className={s.markSub}>{dict.nav.tagline}</span>
        </Link>
        <div className={s.topEnd}>
          <nav aria-label={dict.nav.label} className={s.navDesk}>
            {[...links, { href: `/${lang}/contact`, label: dict.nav.contact }].map(item)}
          </nav>
          <LanguageSwitcher lang={lang} className={s.lang} />
        </div>
      </div>
      <nav aria-label={dict.nav.label} className={`${s.nav} ${s.navMob}`}>
        {links.map(item)}
      </nav>
    </header>
  );
}
