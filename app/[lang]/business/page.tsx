import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { Business } from "@/components/home/business";
import { BookingDialog } from "@/components/booking/booking-dialog";
import s from "@/components/site/site.module.css";

type LangParams = { params: Promise<{ lang: string }> };

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMeta(locale, "/business", dict.seo.businessTitle, dict.seo.businessDescription, dict.meta.siteName, dict.hero.imageAlt);
}

/* דף העסקים: אותו סקשן כמו בבית (כאן הכותרת היא h1), ואחריו "כשהעסק הוא אתם" לפורטרט ומילים. */
export default async function BusinessPage({ params }: LangParams) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const t = dict.business;

  return (
    <>
      <Business lang={locale} dict={dict} as="h1" />
      <section className={s.section} aria-labelledby="solo-h">
        <div className={`${s.wrap} ${s.solo}`}>
          <h2 className={s.h2} id="solo-h">
            {t.soloTitle}
          </h2>
          <p className={s.lead}>{t.soloText}</p>
          <p>
            <Link className={s.link} href={`/${locale}/sessions#words`}>
              {t.soloLink}
            </Link>
          </p>
        </div>
      </section>
      <BookingDialog lang={locale} dict={dict} />
    </>
  );
}
