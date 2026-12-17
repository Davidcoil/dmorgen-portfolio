import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import s from "./home.module.css";

/* "את זה כבר לא אני כתבתי." בבית: עדות גדולה אחת ועוד אחת, וקישור לשאר.
   בעמוד "עליי" (all): כולן. הנוסח מילה במילה, ובאנגלית כתוב שזה תרגום. */
export function Voices({ lang, dict, all = false }: { lang: Locale; dict: Dictionary; all?: boolean }) {
  const t = dict.voices;
  return (
    <section id="voices" className={`${s.voices} ${all ? s.voicesAll : ""}`} aria-labelledby="voices-h">
      <h2 className={s.h2} id="voices-h">
        {t.title}
      </h2>
      {t.translated && <p className={s.note}>{t.translated}</p>}
      <div className={s.quotes}>
        {t.items.slice(0, all ? undefined : 2).map((v) => {
          const he = /[א-ת]/.test(v.quote); // יש הודעה אחת שנכתבה במקור באנגלית
          return (
            <blockquote key={v.who} dir={he ? "rtl" : "ltr"} lang={he ? "he" : "en"}>
              <p>{he ? `״${v.quote}״` : `“${v.quote}”`}</p>
              <footer>{v.who}</footer>
            </blockquote>
          );
        })}
      </div>
      {!all && (
        <Link className={s.link} href={`/${lang}/about#voices`}>
          {t.more}
        </Link>
      )}
    </section>
  );
}
