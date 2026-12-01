"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* מבקר שהדפדפן שלו לא בעברית ונחת על עמוד עברי (בדרך כלל מגוגל): מציעים לו את אותו עמוד באנגלית.
   לא מפנים אותו בכוח, כי עמוד עם שפה בכתובת הוא בחירה מפורשת. נסגר פעם אחת ונזכר. */
const KEY = "dm-lang-hint-dismissed";

export function LanguageHint() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const first = (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase();
    const hebrewBrowser = first.startsWith("he") || first.startsWith("iw");
    setShow(!hebrewBrowser && localStorage.getItem(KEY) !== "1");
  }, []);

  if (!show) return null;

  const close = () => {
    localStorage.setItem(KEY, "1");
    setShow(false);
  };

  return (
    <div
      dir="ltr"
      lang="en"
      className="fixed right-24 bottom-5 left-4 z-40 mx-auto flex max-w-md items-center justify-between gap-3 rounded-full bg-foreground px-5 py-3 text-sm text-background shadow-lg"
    >
      <Link href={pathname.replace(/^\/he(?=\/|$)/, "/en")} onClick={close} className="font-semibold underline underline-offset-4">
        This page in English →
      </Link>
      <button type="button" onClick={close} aria-label="Close" className="px-1 text-background/70 hover:text-background">
        ✕
      </button>
    </div>
  );
}
