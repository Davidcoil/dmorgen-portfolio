import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import s from "@/components/site/site.module.css";

/* הרגע הטיפוגרפי היחיד באתר: "אני לא פוטוגנית", והתשובה של דוד במילים שלו. */
export function Objection({ dict }: { dict: Dictionary }) {
  const t = dict.objection;
  return (
    <section className={s.section} aria-labelledby="obj-h">
      <div className={`${s.wrap} ${s.objection}`}>
        <p className={s.intro}>{t.intro}</p>
        <p className={s.said} id="obj-h">
          {t.saidBefore} <span className={s.no}>{t.saidNo}</span> {t.saidAfter}
        </p>
        <div className={s.answer}>
          <p className={s.who}>{t.who}</p>
          <blockquote>
            <p>{t.answer}</p>
          </blockquote>
        </div>
        <p className={s.feel}>{t.feel}</p>
      </div>
    </section>
  );
}
