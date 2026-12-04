import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import s from "@/components/site/site.module.css";

/* סגירה לעמודי הגלריות: מובילה לשלוש ההצעות, עם מחיר ומה מקבלים. */
export function CtaSection({
  lang,
  copy,
}: {
  lang: Locale;
  copy: { title: string; subtitle: string; primary: string };
}) {
  return (
    <section className={s.section} aria-labelledby="cta-h">
      <div className={s.wrap}>
        <h2 className={s.h2} id="cta-h">
          {copy.title}
        </h2>
        <p className={s.lead}>{copy.subtitle}</p>
        <div className={s.buy}>
          <Link className={s.btn} href={`/${lang}/sessions`}>
            {copy.primary}
          </Link>
        </div>
      </div>
    </section>
  );
}
