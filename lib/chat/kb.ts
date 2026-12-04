/* ============================================================================
 * בסיס הידע של עוזר הצ'אט: תשובות דו-לשוניות לפי כוונה (intent).
 *
 * מבנה ההצעות (4.12.2026): פורטרט אישי ₪2,400, פורטרט ומילים ₪3,900, זוג או משפחה ₪4,000.
 * עובדות רק מתוך המילון (offers, faq). בלי אירועים, בלי חתונות, בלי פרטים משפחתיים.
 * כל מסלול נגמר בדרך ודאית להגיע לדוד: טופס, וואטסאפ, טלפון, או מספר שהושאר כאן.
 * ========================================================================== */

import type { Locale } from "@/lib/i18n/config";
import { siteConfig, telHref, whatsappLink } from "@/lib/site";

export type IntentId =
  | "greeting"
  | "events"
  | "family"
  | "portraits"
  | "business"
  | "pricing"
  | "booking"
  | "turnaround"
  | "clientArea"
  | "about"
  | "contact"
  | "wedding"
  | "callback"
  | "fallback";

export interface ChatAction {
  label: { he: string; en: string };
  href: string;
  external?: boolean;
  primary?: boolean;
}

export interface Intent {
  id: IntentId;
  keywords: { he: string[]; en: string[] };
  answer: { he: string; en: string };
  actions?: ChatAction[];
}

const wa = (message: string, primary = true): ChatAction => ({
  label: { he: "לכתוב לדוד בוואטסאפ", en: "Message David on WhatsApp" },
  href: whatsappLink(message) ?? "#",
  external: true,
  primary,
});

const call = (): ChatAction => ({
  label: {
    he: `להתקשר: ${siteConfig.contactPhone}`,
    en: `Call: ${siteConfig.contactPhone}`,
  },
  href: siteConfig.contactPhone ? telHref(siteConfig.contactPhone) : "#",
});

/** בונה את רשימת הכוונות לשפה. הקישורים מותאמים ל-locale. */
export function getIntents(lang: Locale): Intent[] {
  const L = (he: string, en: string) => ({ he, en });
  const inLang = (path: string) => `/${lang}${path}`;
  const hi = (he: string, en: string) => (lang === "he" ? he : en);
  const contactPage: ChatAction = {
    label: L("לטופס יצירת קשר", "To the contact form"),
    href: inLang("/contact"),
  };

  return [
    {
      id: "greeting",
      keywords: {
        he: ["היי", "שלום", "בוקר טוב", "ערב טוב", "צהריים טובים", "מה נשמע", "הי"],
        en: ["hello", "hi", "hey", "good morning", "good evening", "morning"],
      },
      answer: L(
        "היי. אפשר לשאול על צילום אישי, זוג או משפחה, על העסקים, על המחירים ועל איך מזמינים.",
        "Hi. Ask me about personal sessions, couples and families, business work, prices or how to book."
      ),
    },
    {
      id: "events",
      keywords: {
        he: ["אירוע", "אירועים", "בר מצווה", "בת מצווה", "ברית", "בריתה", "יום הולדת", "חגיגה"],
        en: ["event", "bar mitzvah", "bat mitzvah", "brit", "birthday", "celebration", "party"],
      },
      answer: L(
        "דוד כבר לא מצלם אירועים. מה שאפשר להזמין: צילום אישי למי שלא אוהב להצטלם, זוג או משפחה, ועבודה לעסקים.",
        "David no longer photographs events. What you can book: a personal session for people who don't like being photographed, a couple or family session, and work for businesses."
      ),
      actions: [
        { label: L("מה אפשר להזמין", "What you can book"), href: inLang("/sessions"), primary: true },
        contactPage,
      ],
    },
    {
      id: "family",
      keywords: {
        he: ["משפחה", "משפחתי", "ילדים", "טבע", "צילומי משפחה", "נכדים"],
        en: ["family", "kids", "children", "outdoor", "nature", "family shoot", "grandchildren"],
      },
      answer: L(
        "זוג או משפחה: ₪4,000, עד שעתיים, עד 8 אנשים, גלריה ערוכה תוך 10 ימים. דוד פותח רק 2 מועדים כאלה בחודש.",
        "Couple or family: ₪4,000, up to 2 hours, up to 8 people, edited gallery within 10 days. David opens only 2 of these dates a month."
      ),
      actions: [
        { label: L("להזמנה", "Book"), href: inLang("/contact?offer=family"), primary: true },
        contactPage,
      ],
    },
    {
      id: "portraits",
      keywords: {
        he: ["פורטרט", "פורטרטים", "תדמית אישית", "תמונת פרופיל", "בוק", "פוטוגני"],
        en: ["portrait", "personal branding", "profile photo", "headshot", "photogenic"],
      },
      answer: L(
        "פורטרט אישי: למי שלא אוהב להצטלם. בערך 90 דקות בבוקר של יום חול, בפינה שקטה ומוצלת בירושלים. דוד מכוון כל הזמן, ובסוף בוחרים יחד 12 תמונות, ערוכות תוך שבוע. ₪2,400 כולל מע״מ.",
        "Personal portrait: for people who don't like being photographed. About 90 minutes on a weekday morning, at a quiet shaded spot in Jerusalem. David guides you the whole time, and at the end you choose 12 photos together, edited within a week. ₪2,400 incl. VAT."
      ),
      actions: [
        { label: L("להזמנה", "Book"), href: inLang("/contact?offer=photogenic"), primary: true },
        contactPage,
      ],
    },
    {
      id: "business",
      keywords: {
        he: ["עסק", "עסקי", "עסקים", "מיתוג", "תדמית", "צוות", "כנס", "חברה", "לינקדאין", "שיווק"],
        en: ["business", "branding", "corporate", "team", "conference", "headshots", "linkedin", "company", "marketing"],
      },
      answer: L(
        "לעצמאים: פורטרט ומילים, התמונות וגם טקסט ״אודות״ ושורה לפרופילים, ₪3,900. לעסקים: מודעות, מיילים ודפי נחיתה, מסרים לצוותי מכירה ומערכות AI. מתחילים בשיחה.",
        "For freelancers: Portrait and words, the photos plus an About text and a profile line, ₪3,900. For businesses: ads, emails and landing pages, sales messaging and AI systems. It starts with a conversation."
      ),
      actions: [
        { label: L("לעסקים", "For businesses"), href: inLang("/business"), primary: true },
        wa(hi("היי דוד, יש לי עסק ואני רוצה לדבר.", "Hi David, I have a business and I'd like to talk."), false),
      ],
    },
    {
      id: "pricing",
      keywords: {
        he: ["מחיר", "עולה", "עלות", "כמה", "תעריף", "חבילה", "מחירים", "הצעת מחיר"],
        en: ["price", "cost", "how much", "pricing", "package", "rate", "rates", "quote"],
      },
      answer: L(
        "פורטרט אישי: ₪2,400. פורטרט ומילים (עם טקסטים לעצמאים): ₪3,900. זוג או משפחה: ₪4,000. המחירים כוללים מע״מ. עבודה לעסקים: מתחילים בשיחה.",
        "Personal portrait: ₪2,400. Portrait and words (with words for freelancers): ₪3,900. Couple or family: ₪4,000. Prices include VAT. Business work: it starts with a conversation."
      ),
      actions: [
        { label: L("מה כלול בכל צילום", "What each session includes"), href: inLang("/sessions"), primary: true },
        contactPage,
      ],
    },
    {
      id: "booking",
      keywords: {
        he: ["קביע", "לקבוע", "תאריך", "להזמין", "שריון", "פנוי", "פנויים", "איך מתקדמים", "איך זה עובד"],
        en: ["book", "date", "schedule", "reserve", "available", "availability", "how does it work", "next step"],
      },
      answer: L(
        "בוחרים צילום בטופס וכותבים 2-3 מועדים, לפחות שלושה שבועות מהיום. דוד חוזר לאישור המועד, ואז משלמים בקישור תשלום. עד האישור לא משלמים כלום.",
        "Pick a session in the form and give 2 or 3 dates, at least three weeks out. David confirms the date, then you pay through a payment link. Nothing to pay until he confirms."
      ),
      actions: [
        { ...contactPage, primary: true },
        wa(hi("היי דוד, אני רוצה לבדוק תאריך לצילום.", "Hi David, I'd like to check a date for a shoot."), false),
      ],
    },
    {
      id: "turnaround",
      keywords: {
        he: ["מתי מקבלים", "לקבל את התמונות", "מתי התמונות", "זמן אספקה", "כמה זמן", "מוכנות", "תמונות מוכנות", "עריכה", "מסירה"],
        en: ["delivery", "how long", "turnaround", "ready", "editing", "when will"],
      },
      answer: L(
        "פורטרט אישי: 12 התמונות שבחרתם, ערוכות, תוך שבוע. פורטרט ומילים: הכול תוך 10 ימים. זוג או משפחה: גלריה ערוכה תוך 10 ימים.",
        "Personal session: the 12 photos you chose, edited, within a week. Portrait and words: everything within 10 days. Couple or family: an edited gallery within 10 days."
      ),
    },
    {
      id: "clientArea",
      keywords: {
        he: ["אזור לקוחות", "בחיר", "לבחור תמונות", "גלריה שלי", "התמונות שלי", "bchira"],
        en: ["client area", "choose photos", "my gallery", "my photos", "bchira"],
      },
      answer: L(
        "באזור הלקוחות נכנסים לגלריה האישית שלכם וממשיכים לפי ההנחיות שמופיעות שם. נתקעתם? כתבו לדוד בוואטסאפ.",
        "The client area is where you open your private gallery and follow the instructions there. Stuck? Message David on WhatsApp."
      ),
      actions: [
        { label: L("לאזור הלקוחות", "To the client area"), href: inLang("/client-gallery"), primary: true },
        wa(hi("היי דוד, יש לי שאלה על הגלריה שלי.", "Hi David, I have a question about my gallery."), false),
      ],
    },
    {
      id: "about",
      keywords: {
        he: ["מי אתה", "מי זה דוד", "על דוד", "הצלם", "אודות", "מאחורי המצלמה", "ניסיון"],
        en: ["who is", "about david", "the photographer", "behind the camera", "experience"],
      },
      answer: L(
        "דוד מורגנשטרן מצלם אנשים שלא אוהבים להצטלם, וכותב לעסקים שרוצים שיבחרו בהם. עוד לפני הצילום הוא עסק במודעות ופרסום. כל צילום הוא מצלם בעצמו.",
        "David Morgenstern photographs people who don't like being photographed, and writes for businesses that want to be chosen. Before photography, he worked in advertising. He photographs every session himself."
      ),
      actions: [{ label: L("עוד על דוד", "More about David"), href: inLang("/about"), primary: true }],
    },
    {
      id: "contact",
      keywords: {
        he: ["טלפון", "ליצור קשר", "לדבר", "וואטסאפ", "אימייל", "מייל", "קשר", "להתקשר"],
        en: ["phone", "contact", "talk", "whatsapp", "email", "mail", "call"],
      },
      answer: L(
        "אפשר לכתוב לדוד בוואטסאפ, להתקשר, או למלא את הטופס באתר. ואם תכתבו כאן מספר טלפון, אעביר אותו אליו.",
        "You can message David on WhatsApp, call him, or fill in the form on the site. And if you type a phone number here, I'll pass it on to him."
      ),
      actions: [
        wa(hi("היי דוד, הגעתי מהאתר.", "Hi David, I found you through your website.")),
        call(),
        contactPage,
      ],
    },
    {
      id: "wedding",
      keywords: {
        he: ["חתונה", "חתונות", "כלה", "חופה"],
        en: ["wedding", "bride", "groom", "weddings"],
      },
      answer: L(
        "דוד לא מצלם חתונות ואירועים. מה שאפשר להזמין: צילום אישי, זוג או משפחה, ועבודה לעסקים.",
        "David doesn't photograph weddings or events. What you can book: a personal session, a couple or family session, and work for businesses."
      ),
    },
    {
      id: "callback",
      keywords: { he: [], en: [] },
      answer: L(
        "קיבלתי את המספר. לשלוח אותו לדוד כדי שיחזור אליכם?",
        "Got the number. Shall I send it to David so he can get back to you?"
      ),
    },
    {
      id: "fallback",
      keywords: { he: [], en: [] },
      answer: L(
        "את זה לא הבנתי. אפשר לנסח אחרת, או לכתוב לדוד ישירות. ואם תכתבו כאן מספר טלפון, אעביר אותו אליו.",
        "I didn't catch that. Try rephrasing, or write to David directly. And if you type a phone number here, I'll pass it on to him."
      ),
      actions: [wa(hi("היי דוד, שאלה מהאתר:", "Hi David, a question from the website:")), contactPage],
    },
  ];
}
