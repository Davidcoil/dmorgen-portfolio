import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import s from "@/components/site/site.module.css";

/* המסך הראשון: פורטרט אמיתי גדול, שורת הזהות, דוד והשם בשורה אחת, שלוש דלתות שקטות.
   data-bar-hide: סרגל ההזמנה בטלפון מופיע רק אחרי שהמסך הזה נגלל. */
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <div className={s.hero} id="hero" data-bar-hide="">
      <figure className={s.heroPhoto}>
        <Image
          src="/images/galleries/business/headshot-doctor-woman.jpg"
          width={1080}
          height={1620}
          sizes="(min-width: 900px) 58vw, 100vw"
          priority
          alt={t.imageAlt}
        />
        <figcaption className={s.cap}>{t.caption}</figcaption>
      </figure>
      <div className={s.words}>
        <h1 className={s.h1}>
          {t.titleBefore} <em>{t.titleEm}</em> {t.titleAfter}
        </h1>
        <div className={s.me}>
          <Image src="/images/about-david-portrait.jpg" width={176} height={220} sizes="88px" alt={t.meAlt} />
          <p>{t.me}</p>
        </div>
        <ul className={s.doors} aria-label={t.doorsLabel}>
          <li>
            <a href="#portrait">{t.doorPortrait}</a>
          </li>
          <li>
            <a href="#words">{t.doorWords}</a>
          </li>
          <li>
            <a href="#business">{t.doorBusiness}</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
