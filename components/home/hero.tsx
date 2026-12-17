import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { altOf } from "@/lib/content/galleries";
import s from "./home.module.css";

const LEAD = "/images/hero-real.jpg";
const SECOND = "/images/galleries/portraits/boy-studio-bw.jpg";

/* דיפטיך של שני פורטרטים אמיתיים: צבע מול שחור לבן. הטקסט אף פעם לא על התמונות. */
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  return (
    <div className={s.hero}>
      <div className={s.heroPhotos}>
        <Image src={LEAD} width={1200} height={1800} sizes="(min-width: 900px) 36vw, 60vw" priority alt={altOf(LEAD, lang)} />
        <Image src={SECOND} width={1333} height={2000} sizes="(min-width: 900px) 24vw, 40vw" priority alt={altOf(SECOND, lang)} />
      </div>
      <div className={s.heroText}>
        <h1>{t.title}</h1>
        <p>{t.lead}</p>
        <div className={s.actions}>
          <a className={s.btn} href={`/${lang}/contact`} data-book="">
            {t.book}
          </a>
          <a className={s.link} href="#work">
            {t.work}
          </a>
        </div>
      </div>
    </div>
  );
}
