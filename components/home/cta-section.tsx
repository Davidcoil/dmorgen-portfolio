import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n/config";

/* סגירה לעמודי הגלריות: כותרת, משפט, כפתור לחלון ההזמנה. */
export function CtaSection({
  lang,
  copy,
}: {
  lang: Locale;
  copy: { title: string; subtitle: string; primary: string };
}) {
  return (
    <section className="mt-24 border-t border-border pt-14 md:mt-32">
      <h2 className="max-w-2xl text-4xl leading-tight text-foreground md:text-5xl">{copy.title}</h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{copy.subtitle}</p>
      <Button asChild size="lg" className="mt-8">
        <Link href={`/${lang}/contact`}>{copy.primary}</Link>
      </Button>
    </section>
  );
}
