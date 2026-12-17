import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { phoneLabel, siteConfig, telHref } from "@/lib/site";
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
    <footer className={s.foot}>
      <div className={`${s.wrap} ${s.footIn}`}>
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
              {phoneLabel(lang)}
            </a>
          )}
          {siteConfig.contactEmail && (
            <a href={`mailto:${siteConfig.contactEmail}`} dir="ltr">
              {siteConfig.contactEmail}
            </a>
          )}
        </span>
        <span className={s.rights}>
          © {new Date().getFullYear()} {dict.meta.siteName}. {dict.footer.rights}
          {dict.footer.place}
        </span>
      </div>
    </footer>
  );
}
