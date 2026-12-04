import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import s from "@/components/site/site.module.css";

/* דוד, במילים שלו, עם המצלמה. */
export function AboutShort({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.aboutShort;
  return (
    <section className={s.section} aria-labelledby="about-h">
      <div className={`${s.wrap} ${s.about}`}>
        <div className={s.aboutText}>
          <h2 className={s.h2} id="about-h">
            {t.title}
          </h2>
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link className={s.link} href={`/${lang}/about`}>
            {t.more}
          </Link>
        </div>
        <figure className={s.photo}>
          <Image
            src="/images/about-david-real.jpg"
            width={1000}
            height={1250}
            sizes="(min-width: 900px) 420px, 100vw"
            alt={t.imageAlt}
          />
          <figcaption className={s.cap}>{t.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
