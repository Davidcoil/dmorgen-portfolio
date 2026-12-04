import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import s from "@/components/site/site.module.css";

/* "כך עובד האתר הזה": מסלול הפנייה האמיתי (פנייה → אצל דוד תוך שניות → טיוטה → דוד שולח).
   סטטי וקריא במלואו. הפנייה בדויה וכתוב שהיא בדויה. */
export function Demo({ dict }: { dict: Dictionary }) {
  const t = dict.business.demo;
  return (
    <figure className={s.demo} aria-labelledby="demo-h">
      <div className={s.demoBar}>
        <h3 id="demo-h">{t.title}</h3>
      </div>
      <ol>
        {t.steps.map((step, i) => (
          <li key={step.title}>
            <span className={s.demoT}>{step.label}</span>
            <b>{step.title}</b>
            {i === 0 && (
              <div className={s.card}>
                <dl>
                  <dt>{t.nameLabel}</dt>
                  <dd>{t.name}</dd>
                  <dt>{t.bizLabel}</dt>
                  <dd>{t.biz}</dd>
                  <dt>{t.problemLabel}</dt>
                  <dd>{t.problem}</dd>
                </dl>
              </div>
            )}
            {i === 2 && (
              <div className={`${s.card} ${s.draft}`}>
                <span className={s.draftLbl}>{t.draftLabel}</span>
                {t.draft}
              </div>
            )}
          </li>
        ))}
      </ol>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}
