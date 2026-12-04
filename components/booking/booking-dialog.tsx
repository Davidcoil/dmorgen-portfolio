"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { siteConfig, telHref, whatsappLink } from "@/lib/site";
import { getAttribution } from "@/lib/attribution";
import { dateWeeks, localISO } from "@/lib/booking-dates";
import s from "@/components/site/site.module.css";

/* ============================================================================
 * חלון ההזמנה: שיחה קצרה עם דוד במקום טופס.
 * נפתח מכל קישור עם data-book="<slug>" (photogenic, photogenic-plus, family, business,
 * או ריק לבחירה). הגעה מכפתור של הצעה מדלגת על השאלה "מה מצלמים".
 * צילום: מה מצלמים → תאריכים → איך לחזור → ההודעה (ניתנת לעריכה) → שליחה.
 * עסק:   ספרו על העסק → איך לחזור → ההודעה → שליחה.
 * השליחה עוברת ב-/api/lead בדיוק כמו הטופס הקודם (מקור, וואטסאפ וטלפון אם נכשלה).
 * ========================================================================== */

type Step = "pick" | "dates" | "biz" | "contact" | "message" | "sent" | "fallback";
const FLOWS: Record<"session" | "biz", Step[]> = {
  session: ["pick", "dates", "contact", "message"],
  biz: ["biz", "contact", "message"],
};

const fill = (tpl: string, vars: Record<string, string>) =>
  tpl.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");

export function BookingDialog({
  lang,
  dict,
  autoOpen,
}: {
  lang: Locale;
  dict: Dictionary;
  /** /contact: לפתוח מיד, עם ?offer= אם יש */
  autoOpen?: string;
}) {
  const t = dict.booking;
  const items = dict.offers.items;
  const ref = useRef<HTMLDialogElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const [flow, setFlow] = useState<"session" | "biz">("session");
  const [i, setI] = useState(0);
  const [done, setDone] = useState<"sent" | "fallback" | null>(null);
  const [offer, setOffer] = useState<number | null>(null);
  const [weeks, setWeeks] = useState(2);
  const [dates, setDates] = useState<string[]>([]);
  const [familyNote, setFamilyNote] = useState("");
  const [bizName, setBizName] = useState("");
  const [bizProblem, setBizProblem] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [sending, setSending] = useState(false);
  // שגיאה אחת בכל פעם, ליד השדה שלה (at = id של השדה או של קבוצת הבחירה)
  const [error, setError] = useState<{ msg: string; at: string } | null>(null);

  const step: Step = done ?? FLOWS[flow][i];
  const kind = flow === "biz" ? "business" : offer === 2 ? "family" : "portrait";
  const subtitle =
    flow === "biz" ? t.titleBusiness : offer === null ? "" : offer === 2 ? t.titleFamily : t.titlePortrait;

  const fmt = new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const fmtMonth = new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", { month: "short" });
  const label = (iso: string) => {
    const [y, m, d] = iso.split("-").map(Number);
    return fmt.format(new Date(y, m - 1, d));
  };
  const chosenLabels = [...dates].sort().map(label);

  function validate(st: Step): { msg: string; at: string } | null {
    if (st === "pick" && offer === null) return { msg: t.pickError, at: "bk-pick" };
    if (st === "dates" && dates.length < 2) return { msg: t.datesError, at: "bk-dates" };
    if (st === "biz") {
      if (!bizName.trim()) return { msg: t.bizError, at: "bk-biz" };
      if (!bizProblem.trim()) return { msg: t.bizError, at: "bk-problem" };
    }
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
  }, [offer, dates, bizName, bizProblem, name, phone]);

  // מעבר שלב: גלילה למעלה ופוקוס לכותרת
  useEffect(() => {
    if (!ref.current?.open) return;
    flowRef.current?.scrollTo(0, 0);
    flowRef.current?.querySelector<HTMLElement>("h2")?.focus();
  }, [step]);

  function reset() {
    setDone(null);
    setDates([]);
    setWeeks(2);
    setFamilyNote("");
    setBizName("");
    setBizProblem("");
    setMessage("");
    setError(null);
  }

  function openWith(key: string, from: HTMLElement | null) {
    opener.current = from;
    if (done) reset();
    setError(null);
    if (key === "business") {
      setFlow("biz");
      setI(0);
    } else {
      setFlow("session");
      const idx = items.findIndex((o) => o.slug === key);
      if (idx >= 0) {
        if (idx !== offer) setDates([]);
        setOffer(idx);
        setI(1);
      } else setI(offer === null ? 0 : 1);
    }
    const dlg = ref.current;
    if (dlg && !dlg.open) dlg.showModal();
    document.documentElement.dataset.booking = "open";
    requestAnimationFrame(() => flowRef.current?.querySelector<HTMLElement>("h2")?.focus());
  }

  // כל קישור עם data-book בדף פותח את החלון (בלי JS הקישור מוביל ל-/contact)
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

  useEffect(() => {
    if (autoOpen !== undefined) openWith(autoOpen, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onClose() {
    delete document.documentElement.dataset.booking;
    opener.current?.focus();
  }

  function buildMessage() {
    const L =
      flow === "biz"
        ? [
            fill(t.msgHello, { name: name.trim() }),
            fill(t.msgBiz, { text: bizName.trim() }),
            fill(t.msgProblem, { text: bizProblem.trim() }),
            fill(t.msgPhone, { phone: phone.trim() }),
            email.trim() && fill(t.msgEmail, { text: email.trim() }),
          ]
        : [
            fill(t.msgHello, { name: name.trim() }),
            fill(t.msgWant, { offer: items[offer ?? 0].msgName }),
            fill(t.msgDates, { dates: chosenLabels.join(" / ") }),
            offer === 2 && familyNote.trim() && fill(t.msgFamily, { text: familyNote.trim() }),
            fill(t.msgPhone, { phone: phone.trim() }),
          ];
    setMessage(L.filter(Boolean).join("\n"));
  }

  async function send() {
    setSending(true);
    const o = offer === null ? null : items[offer];
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          source: "form",
          name: name.trim(),
          phone: phone.trim(),
          type: flow === "biz" || !o ? t.bizType : `${o.name} · ${o.price}`,
          date: flow === "biz" ? "" : ([...dates].sort()[0] ?? ""),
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
      (el?.matches("input, textarea") ? el : el?.querySelector<HTMLElement>("input:not(:disabled)"))?.focus();
      return;
    }
    if (step === "message") return void send();
    if (step === "contact") buildMessage();
    setI(i + 1);
  }

  function toggleDate(iso: string) {
    setDates((d) => (d.includes(iso) ? d.filter((x) => x !== iso) : d.length >= 3 ? d : [...d, iso]));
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
  const cols = offer === 2 ? 6 : 5;

  return (
    <dialog ref={ref} className={s.talk} aria-labelledby="talk-title" onClose={onClose}>
      <div className={s.talkIn}>
        <div className={s.talkHead}>
          <div className={s.whoMe}>
            <Image src="/images/about-david-portrait.jpg" width={88} height={88} sizes="44px" alt="" />
            <span id="talk-title">
              {t.who}
              {subtitle && (
                <>
                  {" "}
                  <span>{subtitle}</span>
                </>
              )}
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
                  {items.map((o, idx) => (
                    <label className={s.opt} key={o.slug}>
                      <input
                        type="radio"
                        name="offer"
                        checked={offer === idx}
                        onChange={() => {
                          if (offer !== idx) setDates([]);
                          setOffer(idx);
                        }}
                      />
                      <span className={s.optN}>{o.name}</span>
                      <span className={s.optP}>
                        {o.price}
                        <small>{dict.offers.vat}</small>
                      </span>
                      <span className={s.optD}>{o.summary}</span>
                    </label>
                  ))}
                </fieldset>
                {errFor("bk-pick")}
                <p className={s.terms}>{dict.offers.compare.terms}</p>
              </div>
            )}

            {step === "dates" && offer !== null && (
              <div className={s.st}>
                <h2 tabIndex={-1}>{t.datesTitle}</h2>
                <div className={s.chosen}>
                  <strong>{items[offer].name}</strong>
                  <span className={s.num}>
                    {items[offer].price} {dict.offers.vat}
                  </span>
                  <button type="button" className={s.link} onClick={() => setI(0)}>
                    {t.swap}
                  </button>
                </div>
                <p className={s.hint}>{kind === "family" ? t.datesHintFamily : t.datesHintPortrait}</p>
                <fieldset
                  className={s.opts}
                  id="bk-dates"
                  aria-describedby={error?.at === "bk-dates" ? "bk-dates-err" : undefined}
                >
                  <legend className="sr-only">{t.datesTitle}</legend>
                  <div className={`${s.week} ${cols === 6 ? s.c6 : s.c5}`} aria-hidden="true">
                    {t.weekdays.slice(0, cols).map((d) => (
                      <span className={s.dow} key={d}>
                        {d}
                      </span>
                    ))}
                  </div>
                  {dateWeeks(kind === "family" ? "family" : "portrait", weeks).map((row) =>
                    row.length ? (
                      <div className={`${s.week} ${cols === 6 ? s.c6 : s.c5}`} key={localISO(row[0])}>
                        {row.map((d) => {
                          const iso = localISO(d);
                          const checked = dates.includes(iso);
                          return (
                            <label className={s.day} key={iso} style={{ gridColumn: d.getDay() + 1 }}>
                              <input
                                type="checkbox"
                                checked={checked}
                                disabled={!checked && dates.length >= 3}
                                onChange={() => toggleDate(iso)}
                                aria-label={fmt.format(d)}
                              />
                              <b>{d.getDate()}</b>
                              <small>{fmtMonth.format(d)}</small>
                            </label>
                          );
                        })}
                      </div>
                    ) : null
                  )}
                </fieldset>
                {errFor("bk-dates")}
                <button type="button" className={s.link} onClick={() => setWeeks((w) => w + 2)}>
                  {t.moreDates}
                </button>
                <p className={s.picked} aria-live="polite">
                  {dates.length === 0
                    ? t.pickedNone
                    : fill(dates.length === 1 ? t.pickedOne : t.pickedMany, { dates: chosenLabels.join(" / ") })}
                </p>
                {kind === "family" && (
                  <div className={s.field} style={{ marginTop: 18 }}>
                    <label htmlFor="bk-family">
                      {t.familyField} <em>({t.optional})</em>
                    </label>
                    <textarea id="bk-family" value={familyNote} onChange={(e) => setFamilyNote(e.target.value)} />
                  </div>
                )}
              </div>
            )}

            {step === "biz" && (
              <div className={s.st}>
                <h2 tabIndex={-1}>{t.titleBusiness}</h2>
                <p className={s.hint}>{t.bizHint}</p>
                <div className={s.field}>
                  <label htmlFor="bk-biz">{t.bizName}</label>
                  <input
                    id="bk-biz"
                    autoComplete="organization"
                    value={bizName}
                    onChange={(e) => setBizName(e.target.value)}
                    {...invalid("bk-biz")}
                  />
                  {errFor("bk-biz")}
                </div>
                <div className={s.field}>
                  <label htmlFor="bk-problem">{t.bizProblem}</label>
                  <textarea
                    id="bk-problem"
                    value={bizProblem}
                    onChange={(e) => setBizProblem(e.target.value)}
                    {...invalid("bk-problem")}
                  />
                  {errFor("bk-problem")}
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
                {flow === "biz" && (
                  <div className={s.field}>
                    <label htmlFor="bk-email">
                      {t.email} <em>({t.optional})</em>
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      autoComplete="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                )}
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
                  <textarea id="bk-message" value={message} onChange={(e) => setMessage(e.target.value)} />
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
                <p>
                  {flow === "biz" || offer === null
                    ? t.sentWhatBiz
                    : fill(t.sentWhat, { offer: items[offer].name, dates: chosenLabels.join(" / ") })}
                </p>
                <p>{t.sentNextLabel}</p>
                <ol className={s.sentList}>
                  {(flow === "biz"
                    ? t.sentStepsBiz
                    : [...t.sentSteps, kind === "family" ? t.sentStepFamily : t.sentStepPortrait]
                  ).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ol>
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
                <div className={s.buy}>
                  {wa && (
                    <a className={s.btn} href={wa} target="_blank" rel="noopener noreferrer">
                      {t.sendWhatsapp}
                    </a>
                  )}
                  {siteConfig.contactPhone && (
                    <a className={s.link} href={telHref(siteConfig.contactPhone)}>
                      {t.callLabel}&nbsp;<span dir="ltr">{siteConfig.contactPhone}</span>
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
