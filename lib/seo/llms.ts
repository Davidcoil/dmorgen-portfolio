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
    ["עמוד הבית", `${base}/he`],
    ["עבודות", `${base}/he/galleries`],
    ["על דוד", `${base}/he/about`],
    ["לקביעת צילום", `${base}/he/contact`],
    ["Homepage (English)", `${base}/en`],
    ["Portfolio (English)", `${base}/en/galleries`],
    ["About David (English)", `${base}/en/about`],
    ["Book a shoot (English)", `${base}/en/contact`],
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
    "> " + cleanSeoText(he.hero.title) + " " + cleanSeoText(en.hero.title),
    "",
    cleanSeoText(he.meta.description),
    "",
    "David Morgenstern is a photographer based in Jerusalem, Israel. He works in Hebrew and English. " +
      cleanSeoText(en.meta.description),
    "",
    "## Photography",
    ...en.shoots.items.map((o) => `- ${cleanSeoText(o.kind)}: ${cleanSeoText(o.title)} ${cleanSeoText(o.line)}`),
    "",
    "## Portfolio",
    ...categoriesEn,
    "",
    "## How to book",
    cleanSeoText(en.contact.subtitle) + " " + cleanSeoText(en.booking.pickHint),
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
    "## Galleries in detail",
    categoryDetails,
    "## Contact",
    cleanSeoText(he.contact.subtitle),
    "- Phone / WhatsApp: +972-52-555-5970",
    `- Booking: ${base}/he/contact`,
    "",
  ].join("\n");
}
