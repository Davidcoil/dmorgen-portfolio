import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Assistant } from "next/font/google";
import "../globals.css";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  defaultLocale,
  isRtlLocale,
  locales,
  type Locale,
} from "@/lib/i18n/config";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ChatAssistant } from "@/components/chat-assistant/chat-assistant";
import { JsonLdScript } from "@/lib/seo/json-ld-script";
import { siteGraphJsonLd } from "@/lib/seo/jsonld";
import { Analytics } from "@vercel/analytics/next";

/* Frank Ruhl Libre לכותרות (סריף עברי עריכתי), Assistant לגוף. שתיהן עם עברית ולטינית. */
const fontFrank = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  variable: "--font-frank",
  display: "swap",
  weight: ["300", "400", "500"],
});

const fontAssistant = Assistant({
  subsets: ["hebrew", "latin"],
  variable: "--font-assistant",
  display: "swap",
  weight: ["400", "600"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type LangParams = { params: Promise<{ lang: string }> };

function resolveLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : defaultLocale;
}

/* SEO דינמי לפי שפה — כולל Open Graph לשיתופים */
export async function generateMetadata({
  params,
}: LangParams): Promise<Metadata> {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);
  const base = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"
  ).replace(/\/$/, "");

  return {
    metadataBase: new URL(base),
    title: {
      default: dict.meta.title,
      template: `%s · ${dict.meta.siteName}`,
    },
    description: dict.meta.description,
    openGraph: {
      type: "website",
      locale: locale === "he" ? "he_IL" : "en_US",
      siteName: dict.meta.siteName,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: "/images/og-cover.jpg",
          width: 1200,
          height: 630,
          alt: dict.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/images/og-cover.jpg"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LangLayout({
  children,
  params,
}: LangParams & { children: React.ReactNode }) {
  const { lang } = await params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={isRtlLocale(locale) ? "rtl" : "ltr"}
      className={`${fontAssistant.variable} ${fontFrank.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <a
          href="#main"
          className="absolute -start-[999px] top-0 z-[70] bg-foreground px-4 py-2.5 text-background focus:start-4"
        >
          {dict.nav.skip}
        </a>
        <JsonLdScript
          data={siteGraphJsonLd({ lang: locale, dict })}
        />
        <SiteHeader lang={locale} dict={dict} />
        <main id="main">{children}</main>
        <SiteFooter lang={locale} dict={dict} />
        <ChatAssistant lang={locale} chat={dict.chat} />
        {/* מדידת ביקורים בלי עוגיות (Vercel Web Analytics). מקור ההגעה, כולל chatgpt.com, מופיע בלוח. */}
        <Analytics />
      </body>
    </html>
  );
}
