"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import s from "@/components/site/site.module.css";

/* סרגל הזמנה דק בטלפון (מוסתר במחשב ב-CSS). מופיע אחרי המסך הראשון,
   ונעלם כשמשהו עם data-bar-hide על המסך (המסך הראשון, סקשן העסקים) או כשחלון ההזמנה פתוח. */
export function StickyBar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const els = [...document.querySelectorAll("[data-bar-hide]")];
    const seen = new Map<Element, boolean>(els.map((el) => [el, true]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      setShow(![...seen.values()].some(Boolean));
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // צף הצ׳אט מתרומם מעל הסרגל כשהוא מוצג (globals.css)
  useEffect(() => {
    document.documentElement.dataset.bar = show ? "on" : "off";
  }, [show]);

  return (
    <div className={`${s.bar} ${show ? s.show : ""}`} aria-hidden={!show}>
      <span>{dict.booking.barText}</span>
      <a className={s.btn} href={`/${lang}/contact`} data-book="" tabIndex={show ? 0 : -1}>
        {dict.booking.barCta}
      </a>
    </div>
  );
}
