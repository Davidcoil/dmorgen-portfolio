/* ============================================================================
 * llms.txt / llms-full.txt — תקציר האתר בשפת מודלים (GEO).
 * התוכן נבנה מהמילון הקיים (he/en) ומכתובת האתר ממשתנה הסביבה —
 * כך הוא נשאר מסונכרן עם הקופי באתר, בלי לשכפל מחרוזות ובלי לקבע דומיין.
 * נמסר כ־route handler (app/llms.txt/route.ts) כי קובץ סטטי ב־public/
 * לא יכול לקרוא משתני סביבה.
 * ========================================================================== */

import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import { cleanSeoText } from "./text";

function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/$/, "");
}

function pagesSection(base: string): string {
  const pages: Array<[string, string]> = [
    ["עמוד הבית (עברית)", `${base}/he`],
    ["Homepage (English)", `${base}/en`],
    ["צילומים: מה אפשר להזמין", `${base}/he/sessions`],
    ["עסקים", `${base}/he/business`],
    ["עבודות", `${base}/he/galleries`],
    ["גלריית משפחה וילדים", `${base}/he/galleries/family`],
    ["פורטרטים", `${base}/he/galleries/portraits`],
    ["תדמית לעסקים", `${base}/he/galleries/business`],
    ["על דוד", `${base}/he/about`],
    ["דברו איתי", `${base}/he/contact`],
    ["Sessions (English)", `${base}/en/sessions`],
    ["Business (English)", `${base}/en/business`],
    ["Portfolio (English)", `${base}/en/galleries`],
    ["About David (English)", `${base}/en/about`],
    ["Contact (English)", `${base}/en/contact`],
  ];
  return pages.map(([label, url]) => `- [${label}](${url})`).join("\n");
}

function faqSection(dict: Dictionary): string {
  return dict.faq.items
    .map((item) => `### ${cleanSeoText(item.q)}\n${cleanSeoText(item.a)}`)
    .join("\n\n");
}

/** גרסה קצרה — מה זה האתר, מה השירותים, איך יוצרים קשר. */
export async function buildLlmsTxt(): Promise<string> {
  const base = siteUrl();
  const he = await getDictionary("he");
  const en = await getDictionary("en");
  const categoriesEn = (Object.keys(en.galleries.categories) as Array<
    keyof typeof en.galleries.categories
  >).map((slug) => {
    const cat = en.galleries.categories[slug];
    return `- ${cleanSeoText(cat.title)}: ${cleanSeoText(cat.description)} ${base}/en/galleries/${slug}`;
  });

  return [
    "# David Morgenstern (דוד מורגנשטרן)",
    "",
    "> " + cleanSeoText(he.hero.title) + " " + cleanSeoText(he.objection.feel),
    "",
    cleanSeoText(he.meta.description),
    "",
    "David Morgenstern is a photographer, copywriter and AI systems builder based in Jerusalem, " +
      "who photographs people who don't like being photographed, couples and families, and writes for businesses, in Hebrew or English. " +
      "His line: \"I make people photogenic and businesses in demand.\" He believes a good photo starts with feeling good. " +
      cleanSeoText(en.meta.description),
    "",
    "## What you can book (prices include VAT)",
    ...en.offers.items.map(
      (o) => `- ${cleanSeoText(o.name)} (${o.price} incl. VAT): ${[o.length, o.where, o.gets].map(cleanSeoText).join(" ")}`
    ),
    `- Business work (ads, emails and landing pages, sales messaging, AI systems): starts with a conversation, ${base}/en/business`,
    cleanSeoText(en.offers.compare.payment),
    cleanSeoText(en.offers.compare.terms),
    "",
    "## Portfolio",
    ...categoriesEn,
    "",
    "David does not photograph weddings or events. He photographs every session himself.",
    "",
    "## How it works",
    cleanSeoText(en.contact.subtitle),
    ...en.offers.portrait.steps.map((step, i) => `${i + 1}. ${cleanSeoText(step.title)}: ${cleanSeoText(step.text)}`),
    "",
    "## Contact",
    "- Phone / WhatsApp: +972-52-555-5970",
    `- Website: ${base}`,
    "",
    "## Pages",
    pagesSection(base),
    "",
    "## FAQ",
    faqSection(he),
    "",
    "## FAQ (English)",
    faqSection(en),
    "",
  ].join("\n");
}

/** גרסה מלאה — תקציר מורחב של כל עמוד, לשאילתות עומק של מודלים. */
export async function buildLlmsFullTxt(): Promise<string> {
  const base = siteUrl();
  const he = await getDictionary("he");
  const en = await getDictionary("en");
  const short = await buildLlmsTxt();

  const categoryDetails = (
    Object.keys(he.galleries.categories) as Array<
      keyof typeof he.galleries.categories
    >
  )
    .map((slug) => {
      const cat = he.galleries.categories[slug];
      const catEn = en.galleries.categories[slug];
      return [
        `### ${cleanSeoText(cat.title)}`,
        `${cleanSeoText(cat.description)}`,
        `${cleanSeoText(catEn.title)}: ${cleanSeoText(catEn.description)}`,
        `${base}/he/galleries/${slug}`,
        "",
      ].join("\n");
    })
    .join("\n");

  return [
    short,
    "---",
    "",
    "# Full details",
    "",
    "## About David",
    ...he.about.paragraphs.map((p) => cleanSeoText(p)),
    "",
    ...he.about.values.map(
      (v) => `- **${cleanSeoText(v.title)}**: ${cleanSeoText(v.text)}`
    ),
    "",
    "## Galleries in detail",
    categoryDetails,
    "## הבוקר, שלב אחר שלב",
    ...he.offers.portrait.steps.map((item) => `- **${cleanSeoText(item.title)}**: ${cleanSeoText(item.text)}`),
    "",
    "## For businesses",
    cleanSeoText(he.business.pov),
    ...he.business.does.map((d) => `- ${cleanSeoText(d)}`),
    ...he.business.start.map((d, i) => `${i + 1}. ${cleanSeoText(d)}`),
    "",
    "## Contact",
    cleanSeoText(he.contact.subtitle),
    "- Phone / WhatsApp: +972-52-555-5970",
    `- Booking: ${base}/he/contact`,
    "",
  ].join("\n");
}
