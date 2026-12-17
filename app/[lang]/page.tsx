import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { altOf } from "@/lib/content/galleries";
import { Hero } from "@/components/home/hero";
import { Work } from "@/components/home/work";
import { Shoots } from "@/components/home/shoots";
import { AboutShort } from "@/components/home/about-short";
import { Voices } from "@/components/home/voices";
import { Closing } from "@/components/home/closing";

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const d = await getDictionary(locale);
  return pageMeta(locale, "", d.meta.title, d.meta.description, d.meta.siteName, altOf("/images/hero-real.jpg", locale));
}

/* דף הבית לפי פרק 03 בפלייבוק V3: פתיחה → עבודות → מה אפשר לצלם → דוד → עדויות → סגירה.
   כל כפתור הזמנה פותח את אותו חלון בקשה (ב-layout). */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const locale = resolveLocale((await params).lang);
  const props = { lang: locale, dict: await getDictionary(locale) };

  return (
    <>
      <Hero {...props} />
      <Work {...props} />
      <Shoots {...props} />
      <AboutShort {...props} />
      <Voices {...props} />
      <Closing {...props} />
    </>
  );
}
