import type { NextConfig } from "next";

/* ============================================================================
 * 301 REDIRECTS — מעבר מוויקס בלי לאבד דירוג בגוגל
 * ----------------------------------------------------------------------------
 * כשתעביר את הדומיין מוויקס: ממפה כאן כל כתובת ישנה לכתובת החדשה.
 * כל רשומה = הפניית 301 קבועה (גוגל מעביר את ה״כוח״ של הדירוג לכתובת החדשה).
 *
 * פורמט:
 *   { source: "/old-wix-path", destination: "/he/new-path", permanent: true }
 *
 * שים לב: הכתובות החדשות כוללות קידומת שפה (‎/he/…‎), כי האתר דו־לשוני.
 * ========================================================================== */
const wixRedirects: Array<{
  source: string;
  destination: string;
  permanent: boolean;
}> = [
  // מופה מתוך sitemap.xml של האתר הישן ב-Wix (נשלף 2026-11-08). כותרות העמודים הישנים בהערות.
  // כתובות בעברית מופיעות פעמיים (מפוענח + מקודד) כי הדפדפנים שולחים אותן בשתי הצורות.
  { source: "/general-1", destination: "/he/galleries/portraits", permanent: true }, // צילומי דיוקן
  { source: "/general-6", destination: "/he/galleries/business", permanent: true }, // גרפיקה ומיתוג לעסקים
  { source: "/projects-7", destination: "/he/galleries/events", permanent: true }, // צילומי משפחות ואירועים
  { source: "/מה-אני-עושה", destination: "/he/about", permanent: true }, // צילום אישי וסדנאות
  { source: "/%D7%9E%D7%94-%D7%90%D7%A0%D7%99-%D7%A2%D7%95%D7%A9%D7%94", destination: "/he/about", permanent: true },
  { source: "/שירותים-נוספים", destination: "/he/galleries", permanent: true },
  { source: "/%D7%A9%D7%99%D7%A8%D7%95%D7%AA%D7%99%D7%9D-%D7%A0%D7%95%D7%A1%D7%A4%D7%99%D7%9D", destination: "/he/galleries", permanent: true },
  { source: "/portfolio", destination: "/he/galleries", permanent: true },
  { source: "/portfolio/:slug*", destination: "/he/galleries/events", permanent: true }, // צילומי משפחה בר ובת מצווה
  { source: "/blog", destination: "/he", permanent: true }, // בלוג דמו של Wix, בלי תוכן אמיתי
  { source: "/post/:slug*", destination: "/he", permanent: true },
];

// תת-הדומיינים הישנים של Wix. מחקה בדיוק את מה ש-Wix עושה היום (he.X → X, en.X → /en/X),
// כדי שאפשר יהיה לבטל את Wix בלי שקישורים ישנים ימותו. פעיל רק אחרי שהדומיינים נוספו ל-Vercel.
const subdomainRedirects = (["he", "en", "m"] as const).map((sub) => ({
  source: "/:path*",
  has: [{ type: "host" as const, value: `${sub}.dmorgen.com` }],
  destination: `https://dmorgen.com${sub === "en" ? "/en" : ""}/:path*`,
  permanent: true,
}));

// השפה לפי הטלפון של המבקר. מי שהשפה הראשונה בדפדפן שלו עברית מקבל עברית, כל השאר אנגלית.
// בלי כותרת שפה בכלל (Googlebot, תצוגות קישור) נשאר בדיוק כמו קודם: 308 קבוע לעברית,
// כך שמבחינת גוגל שום דבר לא זז. ההפניות לפי שפה זמניות (307), כי הן משתנות לפי מבקר.
const toEnglish = (hePath: string) => hePath.replace(/^\/he(?=\/|$)/, "/en");
const byBrowserLanguage = (r: { source: string; destination: string }) => [
  { source: r.source, has: [{ type: "header" as const, key: "accept-language", value: "(he|iw).*" }], destination: r.destination, permanent: false },
  { source: r.source, has: [{ type: "header" as const, key: "accept-language" }], destination: toEnglish(r.destination), permanent: false },
  { source: r.source, destination: r.destination, permanent: true },
];
const languageAwareRedirects = [{ source: "/", destination: "/he" }, ...wixRedirects].flatMap(byBrowserLanguage);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // מסתיר X-Powered-By — פחות רעש, יותר פרימיום
  images: {
    formats: ["image/avif", "image/webp"], // פורמטים מודרניים = טעינה מהירה
    // TODO (שלב 2): אם התמונות יישבו על אחסון חיצוני, להוסיף כאן:
    // remotePatterns: [{ protocol: "https", hostname: "images.example.com" }],
  },
  // כותרות אבטחה לכל עמוד. CSP חלקי בכוונה: חוסם הטמעה באתרים זרים, תגיות object, ושליחת טפסים החוצה,
  // בלי לחסום את הסקריפטים של Next (CSP מלא דורש nonce ורינדור דינמי לכל עמוד).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  async redirects() {
    return [...subdomainRedirects, ...languageAwareRedirects];
  },
};

export default nextConfig;
