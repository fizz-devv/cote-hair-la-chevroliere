"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { OPENING_HOURS } from "@/lib/salon-data";
import {
  OpenStatusBadge,
  computeParisSalonStatus,
} from "@/components/OpenStatusBadge";

export function OpeningHoursCard() {
  const [todayIndex, setTodayIndex] = useState<number | null>(null);

  useEffect(() => {
    setTodayIndex(computeParisSalonStatus(new Date()).todayIndex);
  }, []);

  return (
    <section className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
          <h2 className="font-serif text-2xl font-medium text-espresso">
            Horaires d&apos;ouverture
          </h2>
        </div>
        <OpenStatusBadge />
      </div>

      <dl className="mt-3 divide-y divide-hairline/75">
        {OPENING_HOURS.map((day) => {
          const isToday = todayIndex === day.dayIndex;
          const isClosed = day.slots.length === 0;
          return (
            <div
              key={day.dayName}
              className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3.5 text-sm ${
                isToday
                  ? "-mx-3 rounded-lg bg-brass-soft/55 px-3 font-medium"
                  : ""
              }`}
            >
              <dt className="flex items-center gap-2 text-espresso">
                <span className={isToday ? "font-semibold" : "font-medium"}>
                  {day.dayName}
                </span>
                {isToday && (
                  <span className="rounded-full bg-espresso px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ivory">
                    Aujourd&apos;hui
                  </span>
                )}
                {day.isContinuous && (
                  <span className="rounded-full border border-brass/40 bg-brass-soft px-2 py-0.5 text-[10px] font-semibold text-brass-dark">
                    Journée continue
                  </span>
                )}
              </dt>
              <dd
                className={
                  isClosed
                    ? "italic text-muted-ink"
                    : "font-medium tabular-nums text-espresso"
                }
              >
                {day.display}
              </dd>
            </div>
          );
        })}
      </dl>

      <p className="mt-5 rounded-xl bg-linen/80 px-4 py-3 text-xs leading-relaxed text-stone-ink">
        Journée continue le{" "}
        <strong className="font-medium text-espresso">
          vendredi (09h15 – 19h00)
        </strong>{" "}
        et le{" "}
        <strong className="font-medium text-espresso">
          samedi (09h00 – 16h30)
        </strong>
        . Accueil avec ou sans rendez-vous.
      </p>
    </section>
  );
}
