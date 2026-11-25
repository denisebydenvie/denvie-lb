import type { HoursEntry } from "@/lib/types";

/** Is the shop open right now, in the shop's own timezone? */
export function isOpenNow(hours: HoursEntry[], timezone: string, now = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const time = `${get("hour")}:${get("minute")}`;
  return hours.some((h) => h.days.includes(day) && h.open && h.close && time >= h.open && time < h.close);
}

export function formatHours(h: HoursEntry): string {
  return h.open && h.close ? `${h.open} – ${h.close}` : "Closed";
}
