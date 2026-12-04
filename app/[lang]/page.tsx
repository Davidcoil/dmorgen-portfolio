import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { Hero } from "@/components/home/hero";
import { CategoryTabs } from "@/components/home/category-tabs";
import { Offers } from "@/components/offers/offers";
import { HowItWorks } from "@/components/home/how-it-works";
import { Wall } from "@/components/home/wall";
import { Corporate } from "@/components/home/corporate";
import { AboutTeaser } from "@/components/home/about-teaser";
import { CtaSection } from "@/components/home/cta-section";

/* דף הבית: שורת הזהות → שלוש ההצעות → איך זה עובד → הודעות לקוחות →
   עבודות → עסקים → טיזר אישי → סגירה.
   עקרון: הלקוח הוא הגיבור; שום טקסט לא יושבת על פרצוף. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : defaultLocale;
  const d = await getDictionary(locale);
  return pageMeta(locale, "", d.meta.title, d.meta.description, d.meta.siteName, d.hero.imageAlt);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero lang={locale} dict={dict} />
      <Offers lang={locale} dict={dict} />
      <HowItWorks dict={dict} />
      <Wall dict={dict} />
      <CategoryTabs lang={locale} dict={dict} />
      <Corporate lang={locale} dict={dict} />
      <AboutTeaser lang={locale} dict={dict} />
      <CtaSection lang={locale} dict={dict} />
    </>
  );
}
