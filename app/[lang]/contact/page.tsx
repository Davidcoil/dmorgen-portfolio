import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { phoneLabel, siteConfig, telHref, whatsappLink } from "@/lib/site";
import { altOf } from "@/lib/content/galleries";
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
  return pageMeta(locale, "/contact", dict.seo.contactTitle, dict.seo.contactDescription, dict.meta.siteName, altOf("/images/hero-real.jpg", locale));
}

/* לקביעת צילום: חמישה סוגי צילום שפותחים את חלון הבקשה, דרכים ישירות, שאלות.
   ?offer=<slug> פותח את החלון ישר על הצילום הזה (booking-dialog). */
export default async function ContactPage({ params }: LangParams) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const t = dict.contact;
  const wa = whatsappLink(dict.closing.whatsapp);

  const direct = [
    wa && { label: t.direct.whatsappLabel, value: t.direct.whatsappValue, href: wa, ltr: false },
    siteConfig.contactPhone && {
      label: t.direct.phoneLabel,
      value: phoneLabel(locale),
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
      <div className={`${s.wrap} ${s.head}`}>
        <h1 className={s.h1}>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className={`${s.wrap} ${s.body}`}>
        <ul className={s.pick}>
          {dict.shoots.items.map((o) => (
            <li key={o.slug}>
              <a href={`/${locale}/contact?offer=${o.slug}`} data-book={o.slug}>
                <b>{o.kind}</b>
                <span>{o.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={s.more}>
        <div className={`${s.wrap} ${s.moreIn}`}>
          <section aria-labelledby="direct-h">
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
          </section>
          <section aria-labelledby="faq-h">
            <JsonLdScript data={faqJsonLd([...dict.faq.items])} />
            <h2 className={s.h2} id="faq-h">
              {dict.faq.title}
            </h2>
            <dl className={s.faq}>
              {dict.faq.items.map((item) => (
                <div key={item.q}>
                  <dt>{item.q}</dt>
                  <dd>{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
      <div className={s.body} />
    </>
  );
}
