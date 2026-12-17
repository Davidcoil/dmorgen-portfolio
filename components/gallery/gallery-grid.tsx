"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/lib/content/galleries";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import { Lightbox } from "./lightbox";
import s from "@/components/site/site.module.css";

/* קיר תמונות בלי חיתוך. width/height הם רק שמירת מקום; היחס הסופי מגיע מהקובץ. */
export function GalleryGrid({ images, lang, dict }: { images: GalleryImage[]; lang: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className={s.wall}>
        {images.map((image, i) => {
          const tall = image.orientation === "portrait";
          return (
            <button type="button" key={image.src} onClick={() => setOpen(i)}>
              <Image
                src={image.src}
                alt={image.alt[lang]}
                width={tall ? 800 : 1200}
                height={tall ? 1200 : 800}
                sizes="(min-width: 900px) 31vw, 48vw"
              />
            </button>
          );
        })}
      </div>
      <Lightbox images={images} index={open} lang={lang} dict={dict} onChange={setOpen} />
    </>
  );
}
