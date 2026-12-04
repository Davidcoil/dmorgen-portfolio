import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import {
  galleryImages,
  getCategoryImages,
  type GalleryCategorySlug,
} from "@/lib/content/galleries";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaSection } from "@/components/home/cta-section";
import { breadcrumbJsonLd, imageGalleryJsonLd } from "@/lib/seo/jsonld";
import { JsonLdScript } from "@/lib/seo/json-ld-script";
import { truncateDescription } from "@/lib/seo/text";
import s from "@/components/site/site.module.css";

type PageParams = { params: Promise<{ lang: string; category: string }> };

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : defaultLocale;
}

// כל קטגוריה שיש לה תמונות, גם כזו שלא מוצגת ברשימות (events), כדי שקישורים ישנים לא יישברו
const allSlugs = Object.keys(galleryImages) as GalleryCategorySlug[];

function resolveCategory(category: string): GalleryCategorySlug | null {
  return (allSlugs as string[]).includes(category) ? (category as GalleryCategorySlug) : null;
}

export function generateStaticParams() {
  return locales.flatMap((lang) => allSlugs.map((category) => ({ lang, category })));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang, category } = await params;
  const locale = resolveLocale(lang);
  const slug = resolveCategory(category);
  if (!slug) return {};
  const dict = await getDictionary(locale);
  const meta = dict.galleries.categories[slug];
  return pageMeta(
    locale,
    `/galleries/${slug}`,
    meta.metaTitle,
    truncateDescription(meta.intro),
    dict.meta.siteName,
    getCategoryImages(slug)[0]?.alt[locale] ?? dict.hero.imageAlt
  );
}

/* עמוד גלריה לקטגוריה: כותרת SEO + גריד מייסונרי + לייטבוקס. */
export default async function CategoryPage({ params }: PageParams) {
  const { lang, category } = await params;
  const locale = resolveLocale(lang);
  const slug = resolveCategory(category);
  if (!slug) notFound();

  const dict = await getDictionary(locale);
  const meta = dict.galleries.categories[slug];
  const images = getCategoryImages(slug);

  const jsonLd = imageGalleryJsonLd({
    lang: locale,
    name: `${meta.title} · ${dict.meta.siteName}`,
    description: meta.intro,
    pagePath: `/${locale}/galleries/${slug}`,
    images,
  });

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <JsonLdScript
        data={breadcrumbJsonLd([
          [dict.meta.siteName, `/${locale}`],
          [dict.nav.galleries, `/${locale}/galleries`],
          [meta.title, `/${locale}/galleries/${slug}`],
        ])}
      />
      <div className={s.pageHead}>
        <div className={s.wrap}>
          <Link href={`/${locale}/galleries`} className={s.link}>
            {dict.galleries.backToGalleries}
          </Link>
          <h1 className={s.h1} style={{ marginTop: 24 }}>
            {meta.title}
          </h1>
          <p>{meta.intro}</p>
        </div>
      </div>

      <section className={s.section} aria-label={meta.title}>
        <div className={s.wrap}>
          <GalleryGrid images={images} lang={locale} dict={dict} />
        </div>
      </section>

      <CtaSection lang={locale} copy={dict.galleries.cta} />
    </>
  );
}
