import assert from "node:assert/strict";
import { test } from "node:test";
import {
  dayOfDate,
  hoursStatus,
  isClosedOnDate,
  openingHoursSpecification,
  type DayHours,
} from "./hours.ts";

const HOURS: DayHours[] = [
  { day: "Monday", hours: "09:30–19:00" },
  { day: "Tuesday", hours: "09:00–19:00" },
  { day: "Wednesday", hours: "09:30–19:00" },
  { day: "Thursday", hours: "09:30–19:00" },
  { day: "Friday", hours: "09:30–19:00" },
  { day: "Saturday", hours: "09:30–19:00" },
  { day: "Sunday", hours: "Closed" },
];

// South Africa is UTC+2 all year, so 12:00 SAST = 10:00Z.
const at = (iso: string) => new Date(iso);

test("open during trading hours", () => {
  // Friday 11 Dec 2026, 12:00 SAST
  assert.deepEqual(hoursStatus(HOURS, at("2026-12-11T10:00:00Z")), {
    open: true,
    label: "Open now · until 19:00",
  });
});

test("closed before opening, shows today's opening time", () => {
  // Tuesday 15 Dec 2026, 08:00 SAST
  assert.deepEqual(hoursStatus(HOURS, at("2026-12-15T06:00:00Z")), {
    open: false,
    label: "Closed now · opens today at 09:00",
  });
});

test("closed after closing, opens tomorrow", () => {
  // Friday 11 Dec 2026, 19:30 SAST
  assert.deepEqual(hoursStatus(HOURS, at("2026-12-11T17:30:00Z")), {
    open: false,
    label: "Closed now · opens tomorrow at 09:30",
  });
});

test("Sunday is closed and the next opening is Monday", () => {
  // Sunday 13 Dec 2026, 12:00 SAST
  assert.deepEqual(hoursStatus(HOURS, at("2026-12-13T10:00:00Z")), {
    open: false,
    label: "Closed now · opens tomorrow at 09:30",
  });
});

test("Saturday evening points at Monday, skipping closed Sunday", () => {
  // Saturday 12 Dec 2026, 20:00 SAST
  assert.deepEqual(hoursStatus(HOURS, at("2026-12-12T18:00:00Z")), {
    open: false,
    label: "Closed now · opens Monday at 09:30",
  });
});

test("unconfirmed hours give no badge", () => {
  assert.equal(hoursStatus([{ day: "Friday", hours: null }], at("2026-12-11T10:00:00Z")), null);
});

test("dates map to the right weekday and Sundays are closed", () => {
  assert.equal(dayOfDate("2026-12-13"), "Sunday");
  assert.equal(isClosedOnDate(HOURS, "2026-12-13"), true);
  assert.equal(isClosedOnDate(HOURS, "2026-12-14"), false);
  assert.equal(isClosedOnDate(HOURS, ""), false);
});

test("structured data lists only open days", () => {
  const spec = openingHoursSpecification(HOURS);
  assert.equal(spec.length, 6);
  assert.deepEqual(spec[1], {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Tuesday",
    opens: "09:00",
    closes: "19:00",
  });
});
