"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { phoneLabel, siteConfig, telHref, whatsappLink } from "@/lib/site";
import { getAttribution } from "@/lib/attribution";
import s from "@/components/site/site.module.css";

/* ============================================================================
 * חלון הבקשה. יושב ב-layout ונפתח מכל קישור עם data-book="<slug>" (הסלאגים של
 * dict.shoots.items, או ריק לבחירה). הגעה מכפתור של צילום מסוים מדלגת על הבחירה.
 * בוחרים צילום → מועד ומקום (לא חובה) → פרטים → ההודעה (ניתנת לעריכה) → שליחה.
 * זו בקשה ולא הזמנה: אין יומן מחובר ואין תשלום, ולכן לא מציגים זמינות ולא "נקבע".
 * השליחה עוברת ב-/api/lead (מקור, וואטסאפ וטלפון אם נכשלה).
 * ========================================================================== */

const STEPS = ["pick", "when", "contact", "message"] as const;
type Step = (typeof STEPS)[number] | "sent" | "fallback";

const fill = (tpl: string, text: string) => tpl.replace("{text}", () => text);

export function BookingDialog({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.booking;
  const items = dict.shoots.items;
  const ref = useRef<HTMLDialogElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const [i, setI] = useState(0);
  const [done, setDone] = useState<"sent" | "fallback" | null>(null);
  const [slug, setSlug] = useState("");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [sending, setSending] = useState(false);
  // שגיאה אחת בכל פעם, ליד השדה שלה (at = id של השדה או של קבוצת הבחירה)
  const [error, setError] = useState<{ msg: string; at: string } | null>(null);

  const step: Step = done ?? STEPS[i];
  const shoot = items.find((o) => o.slug === slug);

  function validate(st: Step): { msg: string; at: string } | null {
    if (st === "pick" && !shoot) return { msg: t.pickError, at: "bk-pick" };
    if (st === "contact") {
      if (!name.trim()) return { msg: t.nameError, at: "bk-name" };
      if (phone.replace(/\D/g, "").length < 9) return { msg: t.phoneError, at: "bk-phone" };
    }
    return null;
  }

  // השגיאה של שדה: מוצגת מתחתיו ומקושרת אליו
  const invalid = (id: string) =>
    error?.at === id ? { "aria-invalid": true as const, "aria-describedby": `${id}-err` } : {};
  const errFor = (id: string) =>
    error?.at === id ? (
      <p className={s.err} id={`${id}-err`} role="alert">
        {error.msg}
      </p>
    ) : null;

  // שגיאה שמוצגת נעלמת ברגע שהתיקון נעשה
  useEffect(() => {
    if (error) setError(validate(step));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, name, phone]);

  // מעבר שלב: גלילה למעלה ופוקוס לכותרת
  useEffect(() => {
    if (!ref.current?.open) return;
    flowRef.current?.scrollTo(0, 0);
    flowRef.current?.querySelector<HTMLElement>("h2")?.focus();
  }, [step]);

  function openWith(key: string, from: HTMLElement | null) {
    opener.current = from;
    setError(null);
    if (done) {
      setDone(null);
      setDate("");
      setPlace("");
      setNote("");
    }
    const known = items.some((o) => o.slug === key);
    if (known) setSlug(key);
    setI(known ? 1 : 0);
    const dlg = ref.current;
    if (dlg && !dlg.open) dlg.showModal();
    requestAnimationFrame(() => flowRef.current?.querySelector<HTMLElement>("h2")?.focus());
  }

  // כל קישור עם data-book באתר פותח את החלון (בלי JS הקישור מוביל ל-/contact)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-book]");
      if (!el) return;
      e.preventDefault();
      openWith(el.dataset.book ?? "", el);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });

  // קישור ישיר: /contact?offer=family
  useEffect(() => {
    const offer = new URLSearchParams(window.location.search).get("offer");
    if (offer && items.some((o) => o.slug === offer)) openWith(offer, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function dateLabel() {
    const [y, m, d] = date.split("-").map(Number);
    return new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", { dateStyle: "full" }).format(
      new Date(y, m - 1, d)
    );
  }

  function buildMessage() {
    setMessage(
      [
        fill(t.msgHello, name.trim()),
        shoot && fill(t.msgWant, shoot.want),
        date && fill(t.msgDate, dateLabel()),
        place.trim() && fill(t.msgPlace, place.trim()),
        note.trim(),
        fill(t.msgPhone, phone.trim()),
      ]
        .filter(Boolean)
        .join("\n")
    );
  }

  async function send() {
    setSending(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          source: "form",
          name: name.trim(),
          phone: phone.trim(),
          type: shoot?.kind ?? "",
          date,
          message,
          website,
          lang,
          page: window.location.pathname,
          attribution: getAttribution(),
        }),
      });
      setDone(res.ok ? "sent" : "fallback");
    } catch {
      setDone("fallback");
    }
    setSending(false);
  }

  function next() {
    if (done) return ref.current?.close();
    const err = validate(step);
    setError(err);
    if (err) {
      const el = document.getElementById(err.at);
      (el?.matches("input") ? el : el?.querySelector<HTMLElement>("input"))?.focus();
      return;
    }
    if (step === "message") return void send();
    if (step === "contact") buildMessage();
    setI(i + 1);
  }

  const wa = whatsappLink(message);
  const nextLabel = done
    ? t.done
    : step === "contact"
      ? t.toMessage
      : step === "message"
        ? sending
          ? t.sending
          : t.send
        : t.next;

  return (
    <dialog ref={ref} className={s.talk} aria-labelledby="talk-title" onClose={() => opener.current?.focus()}>
      <div className={s.talkIn}>
        <div className={s.talkHead}>
          <div className={s.whoMe}>
            <Image src="/images/about-david-portrait.jpg" width={88} height={88} sizes="44px" alt="" />
            <span id="talk-title">
              {t.who} {shoot && i > 0 && <span>{shoot.want}</span>}
            </span>
          </div>
          <button className={s.x} type="button" aria-label={t.close} onClick={() => ref.current?.close()}>
            <X size={22} aria-hidden />
          </button>
        </div>

        <div className={s.flow} ref={flowRef}>
          <form noValidate onSubmit={(e) => (e.preventDefault(), next())} id="bk-form">
            {/* מלכודת לבוטים: מוסתרת מאנשים ומקוראי מסך */}
            <label className={s.hp} aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>

            {step === "pick" && (
              <div className={s.st}>
                <h2 tabIndex={-1}>{t.pickTitle}</h2>
                <p className={s.hint}>{t.pickHint}</p>
                <fieldset className={s.opts} id="bk-pick" role="radiogroup" {...invalid("bk-pick")}>
                  <legend className="sr-only">{t.pickTitle}</legend>
                  {items.map((o) => (
                    <label className={s.opt} key={o.slug}>
                      <input type="radio" name="offer" checked={slug === o.slug} onChange={() => setSlug(o.slug)} />
                      <b>{o.kind}</b>
                      <span>{o.title}</span>
                    </label>
                  ))}
                </fieldset>
                {errFor("bk-pick")}
              </div>
            )}

            {step === "when" && shoot && (
              <div className={s.st}>
                <h2 tabIndex={-1}>{t.whenTitle}</h2>
                <p className={s.hint}>{t.whenHint}</p>
                <div className={s.chosen}>
                  <strong>{shoot.kind}</strong>
                  <button type="button" className={s.link} onClick={() => setI(0)}>
                    {t.swap}
                  </button>
                </div>
                <div className={s.field}>
                  <label htmlFor="bk-date">
                    {t.date} <em>({t.optional})</em>
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    min={new Date().toLocaleDateString("sv")}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className={s.field}>
                  <label htmlFor="bk-place">
                    {t.place} <em>({t.optional})</em>
                  </label>
                  <input id="bk-place" maxLength={120} value={place} onChange={(e) => setPlace(e.target.value)} />
                </div>
                <div className={s.field}>
                  <label htmlFor="bk-note">
                    {t.note} <em>({t.optional})</em>
                  </label>
                  <textarea id="bk-note" maxLength={900} value={note} onChange={(e) => setNote(e.target.value)} />
                </div>
              </div>
            )}

            {step === "contact" && (
              <div className={s.st}>
                <h2 tabIndex={-1}>{t.contactTitle}</h2>
                <p className={s.hint}>{t.contactHint}</p>
                <div className={s.field}>
                  <label htmlFor="bk-name">{t.name}</label>
                  <input
                    id="bk-name"
                    autoComplete="name"
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    {...invalid("bk-name")}
                  />
                  {errFor("bk-name")}
                </div>
                <div className={s.field}>
                  <label htmlFor="bk-phone">{t.phone}</label>
                  <input
                    id="bk-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    {...invalid("bk-phone")}
                  />
                  {errFor("bk-phone")}
                </div>
              </div>
            )}

            {step === "message" && (
              <div className={s.st}>
                <h2 tabIndex={-1}>{t.messageTitle}</h2>
                <p className={s.hint}>{t.messageHint}</p>
                <div className={s.bubble}>
                  <label className="sr-only" htmlFor="bk-message">
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="bk-message"
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                {wa && (
                  <p>
                    <a className={s.link} href={wa} target="_blank" rel="noopener noreferrer">
                      {t.sameOnWhatsapp}
                    </a>
                  </p>
                )}
                <p className={s.small}>
                  {t.privacyNote} <a href={`/${lang}/privacy`}>{t.privacy}</a>
                </p>
              </div>
            )}

            {step === "sent" && (
              <div className={s.st} role="status">
                <h2 tabIndex={-1}>{t.sentTitle}</h2>
                <p>{t.sentText}</p>
                {wa && (
                  <a className={s.link} href={wa} target="_blank" rel="noopener noreferrer">
                    {t.continueWhatsapp}
                  </a>
                )}
              </div>
            )}

            {step === "fallback" && (
              <div className={s.st} role="status">
                <h2 tabIndex={-1}>{t.fallbackTitle}</h2>
                <p>{t.fallbackText}</p>
                <div className={s.actions}>
                  {wa && (
                    <a className={s.btn} href={wa} target="_blank" rel="noopener noreferrer">
                      {t.sendWhatsapp}
                    </a>
                  )}
                  {siteConfig.contactPhone && (
                    <a className={s.link} href={telHref(siteConfig.contactPhone)}>
                      {t.callLabel}&nbsp;<span dir="ltr">{phoneLabel(lang)}</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </form>
        </div>

        <div className={s.talkFoot}>
          <button
            className={s.back}
            type="button"
            style={{ visibility: !done && i > 0 ? "visible" : "hidden" }}
            onClick={() => {
              setError(null);
              setI(Math.max(0, i - 1));
            }}
          >
            {t.back}
          </button>
          <button className={s.btn} type="submit" form="bk-form" disabled={sending}>
            {nextLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
