import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";

/* מי שנוחת מגוגל ישר על עמוד עבודות רואה מיד מי צילם, עם פנים וקישור אליו. */
export function AuthorLine({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <Link
      href={`/${lang}/about`}
      className="mt-6 inline-flex items-center gap-3 rounded-full border border-border py-1.5 ps-1.5 pe-4 text-sm transition-colors hover:border-champagne-400"
    >
      <Image
        src="/images/about-david-portrait.jpg"
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 rounded-full object-cover object-[50%_25%]"
      />
      <span className="font-semibold text-foreground">{dict.about.imageAlt}</span>
      <span className="text-muted-foreground underline decoration-champagne-400 underline-offset-4">{dict.nav.about}</span>
    </Link>
  );
}
