import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { altOf } from "@/lib/content/galleries";
import { Slip } from "./slip";
import s from "./home.module.css";

const IDEA = "/images/galleries/family/brothers-pyramid-studio.jpg";

/* אחרי תמונת הרעיון: תנועה, פורטרט מקצועי, רגע חי מאירוע, העמדה עם מבטים. כל אחת ביחס המקורי שלה. */
const SEQUENCE = [
  { src: "/images/galleries/events/real-1.jpg", w: 1600, h: 1067, cls: s.w1, sizes: "(min-width: 900px) 62vw, 100vw" },
  { src: "/images/galleries/business/headshot-turtleneck-dark.jpg", w: 1333, h: 2000, cls: s.w2, sizes: "(min-width: 900px) 28vw, 78vw" },
  { src: "/images/galleries/events/barmitzva-party-1.jpg", w: 666, h: 1000, cls: s.w3, sizes: "(min-width: 900px) 28vw, 78vw" },
  { src: "/images/galleries/family/mother-daughters-barmitzva.jpg", w: 2000, h: 1333, cls: s.w4, sizes: "(min-width: 900px) 62vw, 100vw" },
];

/* "יש לי רעיון. בואו רגע לפה.": המשפט מצביע על התמונה שלידו. הבלוק הצבעוני היחיד בדף. */
export function Work({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.work;
  return (
    <section id="work" aria-labelledby="work-h">
      <div className={s.idea}>
        <h2 id="work-h">
          <span>{t.idea}</span> <span>{t.come}</span>
        </h2>
        <div className={s.ideaPhoto}>
          <Image src={IDEA} width={1333} height={2000} sizes="(min-width: 900px) 36vw, 84vw" alt={altOf(IDEA, lang)} />
          <Slip className={s.slipStand}>{dict.hero.direct[0]}</Slip>
        </div>
      </div>
      <div className={s.seq}>
        {SEQUENCE.map((p) => (
          <div key={p.src} className={p.cls}>
            <Image src={p.src} width={p.w} height={p.h} sizes={p.sizes} alt={altOf(p.src, lang)} />
            {p.cls === s.w4 && <Slip className={s.slipLook}>{dict.hero.direct[2]}</Slip>}
          </div>
        ))}
      </div>
      <div className={s.seqEnd}>
        <Link className={s.link} href={`/${lang}/galleries`}>
          {t.all}
        </Link>
        <p>{t.credit}</p>
      </div>
    </section>
  );
}
