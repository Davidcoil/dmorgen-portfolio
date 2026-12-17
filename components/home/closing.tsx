import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { whatsappLink } from "@/lib/site";
import s from "./home.module.css";

/* סגירה לבית ולעמודי הצילום. השאלה נפתחת בוואטסאפ; בלי מספר מוגדר, בעמוד יצירת הקשר. */
export function Closing({ lang, dict, book = "" }: { lang: Locale; dict: Dictionary; book?: string }) {
  const t = dict.closing;
  const wa = whatsappLink(t.whatsapp);
  return (
    <section className={s.closing} aria-labelledby="closing-h">
      <h2 id="closing-h">{t.title}</h2>
      <p>{t.text}</p>
      <div className={s.actions}>
        <a className={s.btn} href={`/${lang}/contact${book && `?offer=${book}`}`} data-book={book}>
          {t.book}
        </a>
        <a
          className={s.link}
          href={wa ?? `/${lang}/contact`}
          {...(wa && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {t.ask}
        </a>
      </div>
    </section>
  );
}
