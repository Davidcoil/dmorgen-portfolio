import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { Demo } from "./demo";
import s from "@/components/site/site.module.css";

/* לעסקים: נקודת מבט, שלוש שורות, איך מתחילים (פנייה משלו, בלי תאריכים),
   והדגמה חיה של מערכת הפניות של האתר כהוכחה. בעמוד /business הכותרת היא h1. */
export function Business({ lang, dict, as: H = "h2" }: { lang: Locale; dict: Dictionary; as?: "h1" | "h2" }) {
  const t = dict.business;
  return (
    <section id="business" className={`${s.section} ${s.biz}`} aria-labelledby="biz-h" data-bar-hide="">
      <div className={s.wrap}>
        <div className={s.bizText}>
          <H className={s.h2} id="biz-h">
            {t.title}
          </H>
          <p className={s.pov}>{t.pov}</p>
          <ul className={s.does}>
            {t.does.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <div className={s.start}>
            <h3>{t.startTitle}</h3>
            <ol>
              {t.start.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
            <div className={s.buy}>
              <a className={s.btn} href={`/${lang}/contact?offer=business`} data-book="business">
                {t.cta}
              </a>
            </div>
          </div>
        </div>
        <Demo dict={dict} />
      </div>
    </section>
  );
}
