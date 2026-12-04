import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { Hero } from "@/components/home/hero";
import { Objection } from "@/components/home/objection";
import { Offers } from "@/components/home/offers";
import { Business } from "@/components/home/business";
import { Voices } from "@/components/home/voices";
import { AboutShort } from "@/components/home/about-short";
import { BookingDialog } from "@/components/booking/booking-dialog";
import { StickyBar } from "@/components/booking/sticky-bar";

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const d = await getDictionary(locale);
  return pageMeta(locale, "", d.meta.title, d.meta.description, d.meta.siteName, d.hero.imageAlt);
}

/* דף הבית: פורטרט ושורת הזהות → "אני לא פוטוגנית" → פורטרט אישי → פורטרט ומילים, זוג או משפחה
   → השוואה אחת → לעסקים → הודעות לקוחות → דוד. כל כפתור הזמנה פותח את אותו חלון. */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero dict={dict} />
      <Objection dict={dict} />
      <Offers lang={locale} dict={dict} />
      <Business lang={locale} dict={dict} />
      <Voices lang={locale} dict={dict} />
      <AboutShort lang={locale} dict={dict} />
      <StickyBar lang={locale} dict={dict} />
      <BookingDialog lang={locale} dict={dict} />
    </>
  );
}
