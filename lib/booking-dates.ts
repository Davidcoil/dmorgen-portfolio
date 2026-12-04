/* ============================================================================
 * תאריכים שאפשר לבקש בהזמנה. פונקציות טהורות בלי ייבוא, כדי ש-node --test יריץ אותן
 * ישירות (tests/booking-dates.test.mjs).
 * - לפחות 21 ימים מהיום. לעולם לא שבת.
 * - פורטרט (אישי, ומילים): ראשון עד חמישי. זוג או משפחה: ראשון עד שישי.
 * - כל הערכים בנויים מחלקי התאריך המקומיים. בלי toISOString: הוא עובר ל-UTC
 *   ומקדים תאריכים ביום אחד בישראל (הבאג של אב הטיפוס א׳).
 * ========================================================================== */

export const MIN_DAYS_AHEAD = 21;

/** יום אחרון בשבוע שמותר (0 = ראשון). */
export function lastWeekday(kind: "portrait" | "family"): number {
  return kind === "family" ? 5 : 4;
}

/** YYYY-MM-DD מהשעון המקומי. */
export function localISO(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** שבועות של תאריכים מותרים, מיושרים לראשון. השבוע הראשון הוא הראשון שיש בו יום מותר;
 *  אם יש בו פחות משלושה ימים, מוסיפים שבוע, כדי ש"שבועיים" יהיו באמת שבועיים של בחירה.
 *  כל שבוע: מערך של תאריכים מותרים בלבד (המיקום בעמודה לפי getDay). */
export function dateWeeks(kind: "portrait" | "family", weeks: number, today = new Date()): Date[][] {
  const min = new Date(today.getFullYear(), today.getMonth(), today.getDate() + MIN_DAYS_AHEAD);
  const last = lastWeekday(kind);
  const skip = min.getDay() > last ? 7 : 0; // היום ה-21 נופל אחרי סוף שבוע העבודה: מתחילים בשבוע הבא
  const sunday = new Date(min.getFullYear(), min.getMonth(), min.getDate() - min.getDay() + skip);
  const short = !skip && last - min.getDay() + 1 < 3 ? 1 : 0;
  const out: Date[][] = [];
  for (let w = 0; w < weeks + short; w++) {
    const row: Date[] = [];
    for (let i = 0; i <= last; i++) {
      const d = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + w * 7 + i);
      if (d >= min) row.push(d);
    }
    out.push(row);
  }
  return out;
}
