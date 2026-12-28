import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { altOf } from "@/lib/content/galleries";
import { Slip } from "./slip";
import s from "./home.module.css";

const LEAD = "/images/galleries/family/family-running-grass.jpg";

/* "הערות במאי": פתק אחד על תמונה שבה רואים את ההוראה מתבצעת, ודוד עצמו כבר במסך הראשון.
   המילה האחרונה בכותרת מסומנת במרקר, בעברית ובאנגלית. */
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  const cut = t.title.lastIndexOf(" ") + 1;
  return (
    <div className={s.hero}>
      <div className={s.heroPhoto}>
        <Image src={LEAD} width={1000} height={667} sizes="(min-width: 900px) 56vw, 100vw" priority alt={altOf(LEAD, lang)} />
        <Slip className={s.slipMove}>{t.direct[1]}</Slip>
      </div>
      <div className={s.heroText}>
        <h1>
          {t.title.slice(0, cut)}
          <mark>{t.title.slice(cut)}</mark>
        </h1>
        <p>{t.lead}</p>
        <div className={s.actions}>
          <a className={s.btn} href={`/${lang}/contact`} data-book="">
            {t.book}
          </a>
          <a className={s.link} href="#work">
            {t.work}
          </a>
        </div>
        <Link className={s.me} href={`/${lang}/about`}>
          <span className={s.face}>
            <Image src="/images/about-david-portrait.jpg" width={1440} height={1800} sizes="220px" alt={dict.meta.siteName} />
          </span>
          <span className={s.hand}>{t.direct.join(", ")}.</span>
        </Link>
      </div>
    </div>
  );
}
