import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { Offers } from "@/components/offers/offers";
import { HowItWorks } from "@/components/home/how-it-works";
import { Wall } from "@/components/home/wall";
import { CtaSection } from "@/components/home/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqJsonLd } from "@/lib/seo/jsonld";
import { JsonLdScript } from "@/lib/seo/json-ld-script";

type LangParams = { params: Promise<{ lang: string }> };

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMeta(locale, "/sessions", dict.seo.sessionsTitle, dict.seo.sessionsDescription, dict.meta.siteName, dict.hero.imageAlt);
}

/* דף הצילומים: כותרת → שלוש ההצעות → איך זה עובד → צילום חוזר → הודעות → שאלות → סגירה. */
export default async function SessionsPage({ params }: LangParams) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const t = dict.sessionsPage;

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-6 pt-36 pb-16 text-center md:pt-44">
          <p className="text-xs font-semibold tracking-[0.3em] text-champagne-600">{t.eyebrow}</p>
          <h1 className="mt-6 font-display text-4xl leading-tight text-balance text-foreground md:text-6xl">
            {t.title}
            <br />
            {t.titleLine2}
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {t.subtitle}
          </p>
        </div>
      </section>

      <Offers lang={locale} dict={dict} heading={false} />

      <section className="border-b border-border bg-champagne-50/60">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="font-display text-3xl text-foreground md:text-4xl">{t.divider}</p>
          <h2 className="mt-12 font-display text-2xl text-foreground">{t.guaranteeTitle}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t.guaranteeText}</p>
        </div>
      </section>

      <HowItWorks dict={dict} />
      <Wall dict={dict} />

      <section className="border-b border-border">
        <JsonLdScript data={faqJsonLd([...dict.faq.items])} />
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <SectionHeading eyebrow={t.eyebrow} title={t.faqTitle} />
          <dl className="mt-12 divide-y divide-border border-y border-border">
            {dict.faq.items.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="font-display text-xl text-foreground">{item.q}</dt>
                <dd className="mt-2 text-base leading-relaxed text-muted-foreground">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaSection lang={locale} dict={dict} />
    </>
  );
}
