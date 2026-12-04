import Link from "next/link";
import { Check } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { SectionHeading } from "@/components/ui/section-heading";

/* שלוש ההצעות שאפשר להזמין. כל כרטיס מוביל לטופס ההזמנה עם ההצעה כבר בחורה.
   only: מציג רק חלק מההצעות (למשל "פוטוגני ומבוקש" בדף העסקים). */
export function Offers({
  lang,
  dict,
  only,
  heading = true,
}: {
  lang: Locale;
  dict: Dictionary;
  only?: string[];
  heading?: boolean;
}) {
  const t = dict.offers;
  const items = only ? t.items.filter((i) => only.includes(i.slug)) : t.items;

  return (
    <section id="offers" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        {heading && <SectionHeading eyebrow={t.eyebrow} title={t.title} />}
        <div
          className={`mt-14 grid gap-6 ${items.length > 1 ? "md:grid-cols-3" : "mx-auto max-w-md"}`}
        >
          {items.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col rounded-lg border border-border bg-card/60 p-8"
            >
              <h3 className="font-display text-2xl text-foreground">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.tagline}</p>
              <p className="mt-6 font-display text-4xl text-foreground">{item.price}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {item.includes.map((line) => (
                  <li key={line} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${lang}/contact?offer=${item.slug}`}
                className="mt-8 rounded-full bg-foreground px-8 py-4 text-center text-sm font-semibold text-background transition-colors duration-300 hover:bg-champagne-600"
              >
                {item.cta}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">{t.note}</p>
      </div>
    </section>
  );
}
