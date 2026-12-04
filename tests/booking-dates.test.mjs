// node --test tests/booking-dates.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { dateWeeks, localISO } from "../lib/booking-dates.ts";

test("dates: 21+ days out, never Saturday, portrait Sun-Thu, family Sun-Fri", () => {
  const today = new Date(2026, 11, 4); // Friday 4 Dec 2026
  const min = new Date(2026, 11, 25);
  for (const kind of ["portrait", "family"]) {
    const weeks = dateWeeks(kind, 2, today);
    assert.equal(weeks.length, kind === "family" ? 3 : 2); // family: the first week has only Friday, so one more
    const all = weeks.flat();
    assert.ok(all.every((d) => d >= min), "at least 21 days out");
    assert.ok(all.every((d) => d.getDay() !== 6), "never Saturday");
    assert.ok(all.every((d) => d.getDay() <= (kind === "family" ? 5 : 4)));
    // weeks are aligned: each row stays inside one Sunday-based week
    for (const row of weeks) assert.ok(row.every((d) => d.getDay() >= 0 && row[0].getDay() <= d.getDay()));
  }
  // 25 Dec 2026 is a Friday: portrait starts the next Sunday, family's first week is that Friday only
  assert.deepEqual(dateWeeks("portrait", 1, today)[0].map(localISO), ["2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31"]);
  assert.deepEqual(dateWeeks("family", 1, today)[0].map(localISO), ["2026-12-25"]);
  // Saturday min: both start the next Sunday
  assert.equal(localISO(dateWeeks("family", 1, new Date(2026, 11, 5))[0][0]), "2026-12-27");
});

test("localISO uses local date parts (no UTC shift)", () => {
  assert.equal(localISO(new Date(2026, 0, 1, 0, 30)), "2026-01-01");
  assert.equal(localISO(new Date(2026, 11, 31, 23, 59)), "2026-12-31");
});
