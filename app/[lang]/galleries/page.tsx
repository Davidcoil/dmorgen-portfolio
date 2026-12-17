import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { altOf, gallerySlugs, getCategoryImages } from "@/lib/content/galleries";
import { Closing } from "@/components/home/closing";
import s from "@/components/site/site.module.css";

type LangParams = { params: Promise<{ lang: string }> };

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMeta(locale, "/galleries", dict.seo.galleriesTitle, dict.seo.galleriesDescription, dict.meta.siteName, altOf("/images/hero-real.jpg", locale));
}

/* עמוד העבודות: ארבע קטגוריות. צילום רוחב מקבל מקום רחב, צילום גובה מקום צר. */
export default async function GalleriesPage({ params }: LangParams) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const t = dict.galleries;

  return (
    <>
      <div className={`${s.wrap} ${s.head}`}>
        <h1 className={s.h1}>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>
      <div className={`${s.wrap} ${s.body}`}>
        <ul className={s.gals}>
          {gallerySlugs.map((slug) => {
            const cover = getCategoryImages(slug)[0];
            const wide = cover.orientation === "landscape";
            return (
              <li key={slug} className={wide ? s.wideLi : undefined}>
                <Link href={`/${locale}/galleries/${slug}`} className={`${s.gal} ${wide ? s.wide : ""}`}>
                  <Image
                    src={cover.src}
                    alt={cover.alt[locale]}
                    width={wide ? 1200 : 800}
                    height={wide ? 800 : 1200}
                    sizes={wide ? "(min-width: 900px) 64vw, 100vw" : "(min-width: 900px) 32vw, 100vw"}
                  />
                  <h2>{t.categories[slug].title}</h2>
                  <p>{t.categories[slug].description}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <Closing lang={locale} dict={dict} />
    </>
  );
}
