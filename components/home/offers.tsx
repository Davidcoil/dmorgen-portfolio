import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { Quote } from "./voices";
import s from "@/components/site/site.module.css";

type Props = { lang: Locale; dict: Dictionary };
type Item = Dictionary["offers"]["items"][number];

/* מחיר כולל מע״מ ליד הכפתור: המחיר מופיע בנקודת הבחירה.
   הכפתור הוא קישור ל-/contact?offer= (עובד גם בלי JS); חלון ההזמנה תופס אותו לפי data-book. */
function Buy({ lang, dict, item }: Props & { item: Item }) {
  return (
    <div className={s.buy}>
      <a className={s.btn} href={`/${lang}/contact?offer=${item.slug}`} data-book={item.slug}>
        {item.cta}
      </a>
      <span className={s.price}>
        {item.price}
        <small>{dict.offers.vat}</small>
      </span>
    </div>
  );
}

/* פורטרט אישי: ההצעה המרכזית. במחשב, תמונה אחת ליד הטקסט והשנייה ליד הציטוט של שני. */
export function PortraitOffer({ lang, dict }: Props) {
  const t = dict.offers.portrait;
  const item = dict.offers.items[0];
  return (
    <section id="portrait" className={s.section} aria-labelledby="portrait-h">
      <div className={`${s.wrap} ${s.flag}`}>
        <div className={s.flagText}>
          <h2 className={s.h2} id="portrait-h">
            {t.title}
          </h2>
          <p className={s.lead}>{t.lead}</p>
        </div>
        <figure className={`${s.photo} ${s.flagPhoto1}`}>
          <Image
            src="/images/galleries/business/headshot-turtleneck-dark.jpg"
            width={1333}
            height={2000}
            sizes="(min-width: 900px) 520px, 50vw"
            alt={t.photo1Alt}
          />
          <figcaption className={s.cap}>{t.photo1Caption}</figcaption>
        </figure>
        <div className={s.flagSteps}>
          <ol className={s.steps} aria-label={t.stepsLabel}>
            {t.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <Buy lang={lang} dict={dict} item={item} />
        </div>
        <figure className={`${s.photo} ${s.flagPhoto2}`}>
          <Image
            src="/images/hero-real.jpg"
            width={1200}
            height={1800}
            sizes="(min-width: 900px) 420px, 50vw"
            alt={t.photo2Alt}
          />
          <figcaption className={s.cap}>{t.photo2Caption}</figcaption>
        </figure>
        <div className={s.flagQuote}>
          <Quote lang={lang} item={dict.voices.items[2]} className={s.quote} />
        </div>
      </div>
    </section>
  );
}

/* פורטרט ומילים, וזוג או משפחה: שני טורים במחשב. */
export function OtherOffers({ lang, dict }: Props) {
  const [, words, family] = dict.offers.items;
  const t = dict.offers;
  return (
    <section className={s.section} aria-label={t.pairLabel}>
      <div className={`${s.wrap} ${s.pair}`}>
        <article className={s.offer} id="words" aria-labelledby="words-h">
          <figure className={s.photo}>
            <Image
              src="/images/galleries/business/headshot-blue-shirt.jpg"
              width={1333}
              height={2000}
              sizes="(min-width: 900px) 560px, 100vw"
              alt={t.words.photoAlt}
            />
            <figcaption className={s.cap}>{t.words.photoCaption}</figcaption>
          </figure>
          <h2 className={s.h2} id="words-h">
            {words.name}
          </h2>
          <p>{t.words.text}</p>
          <Buy lang={lang} dict={dict} item={words} />
        </article>

        <article className={s.offer} id="family" aria-labelledby="family-h">
          <figure className={s.photo}>
            <Image
              src="/images/galleries/family/tower-of-david-hug.jpg"
              width={1333}
              height={2000}
              sizes="(min-width: 900px) 560px, 100vw"
              alt={t.family.photoAlt}
            />
            <figcaption className={s.cap}>{t.family.photoCaption}</figcaption>
          </figure>
          <h2 className={s.h2} id="family-h">
            {family.name}
          </h2>
          <p>{t.family.text}</p>
          <Buy lang={lang} dict={dict} item={family} />
          <Quote lang={lang} item={dict.voices.items[0]} className={s.quote} />
        </article>
      </div>
    </section>
  );
}

/* טבלה אחת לשלוש ההצעות, במקום אותה טבלת פרטים שלוש פעמים.
   בטלפון כל שורה נפרשת: הכותרת, ואז שלוש ההצעות זו מתחת לזו. */
export function CompareOffers({ dict }: { dict: Dictionary }) {
  const t = dict.offers.compare;
  const items = dict.offers.items;
  const rows: Array<[string, (i: Item) => string, boolean?]> = [
    [t.rowPrice, (i) => `${i.price} ${dict.offers.vat}`, true],
    [t.rowLength, (i) => i.length],
    [t.rowWhere, (i) => i.where],
    [t.rowGets, (i) => i.gets],
  ];
  return (
    <section className={s.section} aria-labelledby="compare-h">
      <div className={s.wrap}>
        <h2 className={s.compareTitle} id="compare-h">
          {t.title}
        </h2>
        <table className={s.table}>
          <thead>
            <tr>
              <td />
              {items.map((i) => (
                <th key={i.slug} scope="col">
                  {i.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value, isPrice]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {items.map((i) => (
                  <td key={i.slug} data-offer={i.name} className={isPrice ? s.priceCell : undefined}>
                    <span>{value(i)}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className={s.shared}>
          <p>{t.payment}</p>
          <p>{t.terms}</p>
        </div>
      </div>
    </section>
  );
}

export function Offers(props: Props) {
  return (
    <>
      <PortraitOffer {...props} />
      <OtherOffers {...props} />
      <CompareOffers dict={props.dict} />
    </>
  );
}
