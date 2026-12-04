import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import s from "@/components/site/site.module.css";

type Voice = Dictionary["voices"]["items"][number];

/* הודעת לקוח מילה במילה, עם מירכאות לפי שפה. */
export function Quote({ lang, item, className }: { lang: Locale; item: Voice; className?: string }) {
  const [open, close] = lang === "he" ? ["״", "״"] : ["“", "”"];
  return (
    <blockquote className={className}>
      <p>
        {open}
        {item.quote}
        {close}
      </p>
      <footer>{item.who}</footer>
    </blockquote>
  );
}

/* "את זה כבר לא אני כתבתי." ברירת מחדל: עזריאל ויהודית (שני והאבא כבר ליד ההצעות). */
export function Voices({ lang, dict, pick = [1, 3] }: { lang: Locale; dict: Dictionary; pick?: number[] }) {
  return (
    <section className={s.section} aria-labelledby="voice-h">
      <div className={s.wrap}>
        <h2 className={s.h2} id="voice-h">
          {dict.voices.title}
        </h2>
        <div className={s.quotes}>
          {pick.map((i) => (
            <Quote key={i} lang={lang} item={dict.voices.items[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
