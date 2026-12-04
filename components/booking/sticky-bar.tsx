"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import s from "@/components/site/site.module.css";

/* סרגל הזמנה דק בטלפון (מוסתר במחשב ב-CSS). מופיע אחרי המסך הראשון,
   ונעלם כשמשהו עם data-bar-hide על המסך (המסך הראשון, סקשן העסקים, הפוטר) או כשחלון ההזמנה פתוח.
   ליד ההצעה של זוג ומשפחה הוא מדבר על משפחה ופותח אותה ישר. */
export function StickyBar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [show, setShow] = useState(false);
  const [family, setFamily] = useState(false);
  const t = dict.booking;

  useEffect(() => {
    const els = [...document.querySelectorAll("[data-bar-hide]")];
    const seen = new Map<Element, boolean>(els.map((el) => [el, true]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      setShow(![...seen.values()].some(Boolean));
    });
    els.forEach((el) => io.observe(el));

    const fam = document.getElementById("family");
    const fio = new IntersectionObserver(([e]) => setFamily(e.isIntersecting));
    if (fam) fio.observe(fam);

    return () => {
      io.disconnect();
      fio.disconnect();
      delete document.documentElement.dataset.bar;
    };
  }, []);

  // צף הצ׳אט מתחבא כשהסרגל מוצג (globals.css)
  useEffect(() => {
    document.documentElement.dataset.bar = show ? "on" : "off";
  }, [show]);

  const slug = family ? "family" : "";
  return (
    <div className={`${s.bar} ${show ? s.show : ""}`} aria-hidden={!show}>
      <span>{family ? t.barTextFamily : t.barText}</span>
      <a
        className={s.btn}
        href={`/${lang}/contact${slug ? `?offer=${slug}` : ""}`}
        data-book={slug}
        tabIndex={show ? 0 : -1}
      >
        {family ? t.barCtaFamily : t.barCta}
      </a>
    </div>
  );
}
