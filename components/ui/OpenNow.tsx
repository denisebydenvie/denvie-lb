"use client";

import { useSyncExternalStore } from "react";
import { isOpenNow } from "@/lib/hours";
import type { HoursEntry } from "@/lib/types";

const everyMinute = (cb: () => void) => {
  const t = setInterval(cb, 60_000);
  return () => clearInterval(t);
};

/** "Open now" / "Closed now" pill. Rendered only on the client (depends on the current time). */
export function OpenNow({ hours, timezone }: { hours: HoursEntry[]; timezone: string }) {
  const open = useSyncExternalStore(everyMinute, () => isOpenNow(hours, timezone), () => null);
  if (open === null) return null;
  return (
    <span className="inline-flex items-center gap-2 rounded-pill bg-paper px-3 py-1 text-small font-semibold">
      <span aria-hidden className={`size-2 rounded-full ${open ? "bg-wine motion-safe:animate-pulse" : "bg-muted"}`} />
      {open ? "Open now" : "Closed now"}
    </span>
  );
}
