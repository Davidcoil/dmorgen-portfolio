import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Voices } from "@/components/home/voices";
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
  return pageMeta(locale, "/about", dict.seo.aboutTitle, dict.seo.aboutDescription, dict.meta.siteName, dict.about.imageAlt);
}

/* עליי: דוד במילים שלו (פרק 09), ואחריו כל ההודעות מלקוחות. */
export default async function AboutPage({ params }: LangParams) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const t = dict.about;

  return (
    <>
      <div className={`${s.wrap} ${s.head} ${s.split}`}>
        <div>
          <h1 className={s.h1}>{t.title}</h1>
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className={s.actions}>
            <a className={s.btn} href={`/${locale}/contact`} data-book="">
              {t.book}
            </a>
            <Link className={s.link} href={`/${locale}/galleries`}>
              {t.work}
            </Link>
          </div>
        </div>
        <Image
          src="/images/about-david-portrait.jpg"
          alt={t.imageAlt}
          width={1440}
          height={1800}
          sizes="(min-width: 900px) 42vw, 100vw"
          priority
        />
      </div>
      <Voices lang={locale} dict={dict} all />
      <div className={s.body} />
    </>
  );
}
