import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { gallerySlugs, getCategoryImages } from "@/lib/content/galleries";
import { CtaSection } from "@/components/home/cta-section";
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
  return pageMeta(locale, "/galleries", dict.seo.galleriesTitle, dict.seo.galleriesDescription, dict.meta.siteName, dict.hero.imageAlt);
}

/* עמוד העבודות: שלוש קטגוריות, תמונה וכותרת לכל אחת, באותו רוחב כמו שאר האתר. */
export default async function GalleriesPage({ params }: LangParams) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return (
    <>
      <div className={s.pageHead}>
        <div className={s.wrap}>
          <h1 className={s.h1}>{dict.galleries.title}</h1>
          <p>{dict.galleries.subtitle}</p>
        </div>
      </div>

      <section className={s.section} aria-label={dict.galleries.title}>
        <ul className={`${s.wrap} ${s.gals}`}>
          {gallerySlugs.map((slug) => {
            const meta = dict.galleries.categories[slug];
            const cover = getCategoryImages(slug)[0];
            return (
              <li key={slug}>
                <Link href={`/${locale}/galleries/${slug}`} className={s.gal}>
                  {cover && (
                    <Image
                      src={cover.src}
                      alt={cover.alt[locale]}
                      width={800}
                      height={1000}
                      sizes="(min-width: 900px) 33vw, 100vw"
                    />
                  )}
                  <h2>{meta.title}</h2>
                  <p>{meta.description}</p>
                  <span className={s.link}>{dict.galleries.viewFullGallery}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <CtaSection lang={locale} copy={dict.galleries.cta} />
    </>
  );
}
