import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { siteConfig, telHref, whatsappLink } from "@/lib/site";
import { BookingDialog } from "@/components/booking/booking-dialog";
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
  return pageMeta(locale, "/contact", dict.seo.contactTitle, dict.seo.contactDescription, dict.meta.siteName, dict.hero.imageAlt);
}

/* צור קשר: בחירה ראשונה בין צילום (שלוש ההצעות) לעסק, דרכים ישירות, שאלות.
   ?offer= (מכפתור של הצעה, או בלי JS) פותח את חלון ההזמנה ישר על ההצעה. */
const OFFERS = ["photogenic", "photogenic-plus", "family", "business"];

export default async function ContactPage({
  params,
  searchParams,
}: LangParams & { searchParams: Promise<{ offer?: string }> }) {
  const locale = resolveLocale((await params).lang);
  const { offer } = await searchParams;
  const dict = await getDictionary(locale);
  const t = dict.contact;
  const wa = whatsappLink(t.direct.whatsappMessage);
  const preselect = offer && OFFERS.includes(offer) ? offer : "";

  const direct = [
    wa && { label: t.direct.whatsappLabel, value: t.direct.whatsappValue, href: wa, ltr: false },
    siteConfig.contactPhone && {
      label: t.direct.phoneLabel,
      value: siteConfig.contactPhone,
      href: telHref(siteConfig.contactPhone),
      ltr: true,
    },
    siteConfig.contactEmail && {
      label: t.direct.emailLabel,
      value: siteConfig.contactEmail,
      href: `mailto:${siteConfig.contactEmail}`,
      ltr: true,
    },
  ].filter(Boolean) as { label: string; value: string; href: string; ltr: boolean }[];

  return (
    <>
      <div className={s.pageHead}>
        <div className={s.wrap}>
          <h1 className={s.h1}>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </div>

      <section className={s.section} aria-label={t.title}>
        <div className={`${s.wrap} ${s.choose}`}>
          <div>
            <h2 className={s.h2}>{t.photoTitle}</h2>
            <p>{t.photoHint}</p>
            <ul className={s.pick}>
              {dict.offers.items.map((o) => (
                <li key={o.slug}>
                  <a href={`/${locale}/contact?offer=${o.slug}`} data-book={o.slug}>
                    <span className={s.optN}>{o.name}</span>
                    <span className={s.optP}>
                      {o.price}
                      <small>{dict.offers.vat}</small>
                    </span>
                    <span className={s.optD}>{o.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={s.h2}>{t.bizTitle}</h2>
            <p>{t.bizText}</p>
            <div className={s.buy}>
              <a className={s.btn} href={`/${locale}/contact?offer=business`} data-book="business">
                {dict.business.cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="direct-h">
        <div className={s.wrap}>
          <h2 className={s.h2} id="direct-h">
            {t.direct.title}
          </h2>
          <ul className={s.direct}>
            {direct.map((d) => (
              <li key={d.label}>
                <a
                  href={d.href}
                  target={d.href.startsWith("http") ? "_blank" : undefined}
                  rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <span>{d.label}</span>
                  <span dir={d.ltr ? "ltr" : undefined}>{d.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.section} aria-labelledby="faq-h">
        <JsonLdScript data={faqJsonLd([...dict.faq.items])} />
        <div className={s.wrap}>
          <h2 className={s.h2} id="faq-h">
            {dict.sessionsPage.faqTitle}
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

      <BookingDialog lang={locale} dict={dict} autoOpen={preselect || undefined} />
    </>
  );
}
