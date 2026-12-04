import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { siteConfig, telHref } from "@/lib/site";
import s from "@/components/site/site.module.css";

export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const links = [
    { href: `/${lang}/galleries`, label: dict.nav.galleries },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/client-gallery`, label: dict.nav.clientArea },
    { href: `/${lang}/contact`, label: dict.nav.contact },
    { href: `/${lang}/privacy`, label: dict.footer.privacy },
  ];

  return (
    // data-bar-hide: סרגל ההזמנה בטלפון יורד כשהפוטר על המסך, כדי שלא יסתיר אותו
    <footer className={s.foot} data-bar-hide="">
      <div className={`${s.wrap} ${s.footIn}`}>
        <span>
          {dict.meta.siteName}. {dict.nav.tagline}.
        </span>
        <span className={s.footLinks}>
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </span>
        <span className={s.footLinks}>
          {siteConfig.whatsappNumber && (
            <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              {dict.footer.whatsapp}
            </a>
          )}
          {siteConfig.contactPhone && (
            <a href={telHref(siteConfig.contactPhone)} dir="ltr">
              {siteConfig.contactPhone}
            </a>
          )}
          {siteConfig.contactEmail && (
            <a href={`mailto:${siteConfig.contactEmail}`} dir="ltr">
              {siteConfig.contactEmail}
            </a>
          )}
        </span>
        <span>
          © {new Date().getFullYear()} {dict.meta.siteName}. {dict.footer.rights}
        </span>
      </div>
    </footer>
  );
}
