"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/lib/content/galleries";
import type { Dictionary } from "@/lib/i18n/dictionaries/he";
import type { Locale } from "@/lib/i18n/config";
import s from "@/components/site/site.module.css";

/* תצוגת תמונה מלאה ב-<dialog> רגיל: הדפדפן דואג ל-Esc, למלכודת הפוקוס ולהחזרתו.
   חצי המקלדת לפי כיוון הקריאה: בעברית שמאלה = הבאה. */
export function Lightbox({
  images,
  index,
  lang,
  dict,
  onChange,
}: {
  images: GalleryImage[];
  index: number | null;
  lang: Locale;
  dict: Dictionary;
  onChange: (index: number | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const t = dict.galleries;
  const image = index === null ? null : images[index];
  const go = (by: number) => index !== null && onChange((index + by + images.length) % images.length);
  const [Prev, Next] = lang === "he" ? [ChevronRight, ChevronLeft] : [ChevronLeft, ChevronRight];

  useEffect(() => {
    if (image && !ref.current?.open) ref.current?.showModal();
  }, [image]);

  return (
    <dialog
      ref={ref}
      className={s.box}
      aria-label={image?.alt[lang]}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === (lang === "he" ? "ArrowLeft" : "ArrowRight")) go(1);
        if (e.key === (lang === "he" ? "ArrowRight" : "ArrowLeft")) go(-1);
      }}
    >
      {image && index !== null && (
        <>
          <div className={s.boxBar}>
            <span dir="ltr">
              {index + 1} / {images.length}
            </span>
            <button type="button" onClick={() => ref.current?.close()} aria-label={t.closePreview}>
              <X size={24} aria-hidden />
            </button>
          </div>
          <div className={s.boxPic}>
            <Image key={image.src} src={image.src} alt={image.alt[lang]} fill sizes="100vw" />
          </div>
          <div className={s.boxBar}>
            <button type="button" onClick={() => go(-1)} aria-label={t.prevImage}>
              <Prev size={28} aria-hidden />
            </button>
            <p>{image.alt[lang]}</p>
            <button type="button" onClick={() => go(1)} aria-label={t.nextImage}>
              <Next size={28} aria-hidden />
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
