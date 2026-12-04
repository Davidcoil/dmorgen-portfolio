"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import s from "@/components/site/site.module.css";

/* "כך עובד האתר הזה": הדגמה של מסלול הפנייה האמיתי (פנייה → אצל דוד תוך שניות → טיוטה).
   הפנייה בדויה וכתוב שהיא בדויה. רצה פעם אחת כשנכנסת למסך, ושוב בלחיצה. */
export function Demo({ dict }: { dict: Dictionary }) {
  const t = dict.business.demo;
  const ref = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const [on, setOn] = useState(0); // כמה שלבים דולקים
  const [typed, setTyped] = useState(0); // כמה תווים מהטיוטה

  function play() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(4);
      setTyped(t.draft.length);
      return;
    }
    setOn(0);
    setTyped(0);
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    at(200, () => setOn(1));
    at(1300, () => setOn(2));
    at(2300, () => setOn(3));
    for (let i = 1; i <= t.draft.length; i++) at(2600 + i * 24, () => setTyped(i));
    at(2800 + t.draft.length * 24, () => setOn(4));
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    const list = timers.current;
    return () => {
      io.disconnect();
      list.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <figure className={s.demo} ref={ref} aria-labelledby="demo-h">
      <div className={s.demoBar}>
        <h3 id="demo-h">{t.title}</h3>
        <button className={s.demoPlay} type="button" onClick={play}>
          {t.replay}
        </button>
      </div>
      <ol>
        {t.steps.map((step, i) => (
          <li key={step.title} className={on > i ? s.on : undefined}>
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
                {/* קוראי מסך מקבלים את כל הטיוטה מיד, בלי ההקלדה */}
                <span aria-hidden="true">{t.draft.slice(0, typed)}</span>
                <span className="sr-only">{t.draft}</span>
              </div>
            )}
          </li>
        ))}
      </ol>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}
