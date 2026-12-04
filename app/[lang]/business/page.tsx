import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/seo/meta";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { Offers } from "@/components/offers/offers";
import { SectionHeading } from "@/components/ui/section-heading";

type LangParams = { params: Promise<{ lang: string }> };

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang) ? (lang as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMeta(locale, "/business", dict.seo.businessTitle, dict.seo.businessDescription, dict.meta.siteName, dict.hero.imageAlt);
}

const btn =
  "inline-block rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background transition-colors duration-300 hover:bg-champagne-600";

/* דף העסקים: כותרת → כשהעסק הוא אתם (פוטוגני ומבוקש) → פרויקטים (טופס) → הרצאה לחברות (טופס).
   פרויקטים והרצאות בלי מחירון: הם עוברים דרך שיחה. */
export default async function BusinessPage({ params }: LangParams) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const t = dict.businessPage;

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-6 pt-36 pb-16 text-center md:pt-44">
          <p className="text-xs font-semibold tracking-[0.3em] text-champagne-600">{t.eyebrow}</p>
          <h1 className="mt-6 font-display text-4xl leading-tight text-balance text-foreground md:text-6xl">
            {t.title}
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {t.subtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 pt-20 text-center md:pt-28">
          <h2 className="font-display text-3xl text-foreground md:text-4xl">{t.soloTitle}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{t.soloText}</p>
        </div>
        <Offers lang={locale} dict={dict} only={["photogenic-plus"]} heading={false} />
      </section>

      <section className="border-b border-border bg-champagne-50/60">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading eyebrow={t.eyebrow} title={t.projectsTitle} subtitle={t.projectsText} />
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {t.projects.map((p) => (
              <div key={p.title} className="border-t-2 border-champagne-300 pt-6">
                <h3 className="font-display text-xl text-foreground">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href={`/${locale}/contact?offer=business`} className={btn}>
              {t.projectsCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
          <h2 className="font-display text-3xl text-foreground md:text-4xl">{t.groupsTitle}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{t.groupsText}</p>
          <Link href={`/${locale}/contact?offer=talk`} className={`${btn} mt-10`}>
            {t.groupsCta}
          </Link>
        </div>
      </section>
    </>
  );
}
