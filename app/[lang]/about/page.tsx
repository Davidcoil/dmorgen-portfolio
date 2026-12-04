import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import s from "@/components/site/site.module.css";

type LangParams = { params: Promise<{ lang: string }> };

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : defaultLocale;
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  return pageMeta(locale, "/about", dict.seo.aboutTitle, dict.seo.aboutDescription, dict.meta.siteName, dict.hero.imageAlt);
}

/* עליי: דוד במילים שלו, ליד התמונה שלו. בלי ציטוטי לקוחות (הם בדף הבית ובצילומים). */
export default async function AboutPage({ params }: LangParams) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const t = dict.about;

  return (
    <>
      <div className={s.pageHead}>
        <div className={`${s.wrap} ${s.about}`}>
          <div className={s.aboutText}>
            <h1 className={s.h1}>{t.title}</h1>
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <figure className={s.photo}>
            <Image
              src="/images/about-david-real.jpg"
              alt={t.imageAlt}
              width={1000}
              height={1250}
              sizes="(min-width: 900px) 420px, 100vw"
              priority
            />
          </figure>
        </div>
      </div>

      <section className={s.section} aria-label={t.valuesLabel}>
        <div className={s.wrap}>
          <ul className={`${s.steps} ${s.three}`}>
            {t.values.map((v) => (
              <li key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
          <div className={s.buy}>
            <Link className={s.btn} href={`/${locale}/galleries`}>
              {t.ctaPrimary}
            </Link>
            <Link className={s.link} href={`/${locale}/contact`}>
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
