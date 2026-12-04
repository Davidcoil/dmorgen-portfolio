import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { Offers } from "@/components/home/offers";
import { Voices } from "@/components/home/voices";
import { BookingDialog } from "@/components/booking/booking-dialog";
import { StickyBar } from "@/components/booking/sticky-bar";
import { faqJsonLd } from "@/lib/seo/jsonld";
import { JsonLdScript } from "@/lib/seo/json-ld-script";
import s from "@/components/site/site.module.css";

type LangParams = { params: Promise<{ lang: string }> };

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMeta(locale, "/sessions", dict.seo.sessionsTitle, dict.seo.sessionsDescription, dict.meta.siteName, dict.hero.imageAlt);
}

/* דף הצילומים (מי שמגיע מגוגל): כותרת → אותן הצעות כמו בבית → הודעות → שאלות. */
export default async function SessionsPage({ params }: LangParams) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const t = dict.sessionsPage;

  return (
    <>
      <div className={s.pageHead} data-bar-hide="">
        <div className={s.wrap}>
          <h1 className={s.h1}>
            {t.title} {t.titleLine2}
          </h1>
          <p>{t.subtitle}</p>
        </div>
      </div>

      <Offers lang={locale} dict={dict} />
      <Voices lang={locale} dict={dict} />

      <section className={s.section} aria-labelledby="faq-h">
        <JsonLdScript data={faqJsonLd([...dict.faq.items])} />
        <div className={s.wrap}>
          <h2 className={s.h2} id="faq-h">
            {t.faqTitle}
          </h2>
          <dl className={s.faq}>
            {dict.faq.items.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <StickyBar lang={locale} dict={dict} />
      <BookingDialog lang={locale} dict={dict} />
    </>
  );
}
