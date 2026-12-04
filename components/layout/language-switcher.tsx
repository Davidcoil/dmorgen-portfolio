"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";

/* מחליף שפה: מחליף את קידומת השפה בנתיב הנוכחי, שומר על שאר הנתיב. */
export function LanguageSwitcher({ lang, className }: { lang: Locale; className?: string }) {
  const pathname = usePathname();
  const other: Locale = lang === "he" ? "en" : "he";
  const rest = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), "");

  return (
    <Link href={`/${other}${rest}`} hrefLang={other} lang={other} className={className}>
      {other === "he" ? "עברית" : "English"}
    </Link>
  );
}
