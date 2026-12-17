import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { altOf } from "@/lib/content/galleries";
import s from "./home.module.css";

/* תמונה, עמוד ונקודת מיקוד לכל סוג צילום, לפי הסלאג במילון. */
const VIEW: Record<string, { src: string; href: string; pos?: string }> = {
  personal: { src: "/images/hero-real.jpg", href: "portraits", pos: "50% 0%" },
  family: { src: "/images/galleries/family/family-studio-embrace.jpg", href: "family", pos: "50% 22%" },
  branding: { src: "/images/galleries/business/headshot-suit-maroon-tie.jpg", href: "business", pos: "50% 30%" },
  events: { src: "/images/galleries/events/barmitzva-party-5.jpg", href: "events" },
  business: { src: "/images/galleries/business/headshot-dentist-woman.jpg", href: "business#business", pos: "50% 34%" },
};

/* שלוש הצעות מובילות, ואחריהן שורה עם אירועים ועסקים. בלי מחיר: עוד לא אושר. */
export function Shoots({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.shoots;
  return (
    <section id="shoots" className={s.shoots} aria-labelledby="shoots-h">
      <h2 className={s.h2} id="shoots-h">
        {t.title}
      </h2>
      <ul>
        {t.items.map((o) => {
          const v = VIEW[o.slug];
          return (
            <li key={o.slug}>
              <Link href={`/${lang}/galleries/${v.href}`}>
                <Image
                  src={v.src}
                  width={1200}
                  height={1500}
                  sizes="(min-width: 900px) 46vw, 100vw"
                  style={{ objectPosition: v.pos }}
                  alt={altOf(v.src, lang)}
                />
                <p className={s.kind}>{o.kind}</p>
                <h3>{o.title}</h3>
                <p>{o.line}</p>
                <span className={s.link}>{t.more}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
