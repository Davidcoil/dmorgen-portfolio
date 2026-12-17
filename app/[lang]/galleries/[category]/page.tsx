import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { gallerySlugs, getCategoryImages, type GalleryCategorySlug } from "@/lib/content/galleries";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Closing } from "@/components/home/closing";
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

function resolveCategory(category: string): GalleryCategorySlug | null {
  return (gallerySlugs as string[]).includes(category) ? (category as GalleryCategorySlug) : null;
}

export function generateStaticParams() {
  return locales.flatMap((lang) => gallerySlugs.map((category) => ({ lang, category })));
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
    truncateDescription(meta.description),
    dict.meta.siteName,
    getCategoryImages(slug)[0].alt[locale]
  );
}

/* עמוד צילום: כותרת וקופי ליד צילום פותח, קיר עבודות, ואז הפרטים עם כפתור לחלון הבקשה. */
export default async function CategoryPage({ params }: PageParams) {
  const { lang, category } = await params;
  const locale = resolveLocale(lang);
  const slug = resolveCategory(category);
  if (!slug) notFound();

  const dict = await getDictionary(locale);
  const meta = dict.galleries.categories[slug];
  const images = getCategoryImages(slug);
  const cover = images[0];
  const tall = cover.orientation === "portrait";
  const cta = (book: string, label: string) => (
    <a className={s.btn} href={`/${locale}/contact?offer=${book}`} data-book={book}>
      {label}
    </a>
  );

  const jsonLd = imageGalleryJsonLd({
    lang: locale,
    name: `${meta.title} · ${dict.meta.siteName}`,
    description: meta.description,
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
      <div className={`${s.wrap} ${s.head} ${s.split} ${tall ? "" : s.splitWide}`}>
        <div>
          <Link href={`/${locale}/galleries`} className={s.item}>
            {dict.galleries.backToGalleries}
          </Link>
          <h1 className={s.h1}>{meta.headline}</h1>
          {meta.lead && <p className={s.bigLead}>{meta.lead}</p>}
          {meta.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className={s.actions}>{cta(meta.book, meta.cta)}</div>
        </div>
        <Image
          src={cover.src}
          alt={cover.alt[locale]}
          width={tall ? 800 : 1200}
          height={tall ? 1200 : 800}
          sizes="(min-width: 900px) 56vw, 100vw"
          priority
        />
      </div>

      <section className={`${s.wrap} ${s.body}`} aria-label={meta.title}>
        <GalleryGrid images={images.slice(1)} lang={locale} dict={dict} />
      </section>

      {meta.sections.length > 0 ? (
        <div className={s.more}>
          <div className={`${s.wrap} ${s.moreIn}`}>
            {meta.sections.map((x) => (
              <section key={x.id} id={x.id} aria-labelledby={`${x.id}-h`}>
                <h2 className={s.h2} id={`${x.id}-h`}>
                  {x.title}
                </h2>
                {x.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {x.cta && cta(x.book, x.cta)}
              </section>
            ))}
          </div>
        </div>
      ) : (
        <Closing lang={locale} dict={dict} />
      )}
    </>
  );
}
