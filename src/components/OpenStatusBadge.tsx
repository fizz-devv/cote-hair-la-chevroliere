"use client";

import { useEffect, useState } from "react";
import { OPENING_HOURS, type DaySchedule } from "@/lib/salon-data";

export interface ParisStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  todayIndex: number;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function formatHourFr(hhmm: string): string {
  return hhmm.replace(":", "h");
}

function getScheduleByDayIndex(dayIndex: number): DaySchedule {
  return (
    OPENING_HOURS.find((item) => item.dayIndex === dayIndex) ?? OPENING_HOURS[0]
  );
}

export function computeParisSalonStatus(now: Date = new Date()): ParisStatus {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "00";
  const minuteStr = parts.find((p) => p.type === "minute")?.value ?? "00";

  const todayIndex = WEEKDAY_MAP[weekdayStr] ?? 1;
  const hour = Number(hourStr) === 24 ? 0 : Number(hourStr);
  const currentMinutes = hour * 60 + Number(minuteStr);

  const todaySchedule = getScheduleByDayIndex(todayIndex);

  // Check if currently within an open slot today
  for (const slot of todaySchedule.slots) {
    const start = toMinutes(slot.open);
    const end = toMinutes(slot.close);
    if (currentMinutes >= start && currentMinutes < end) {
      return {
        isOpen: true,
        label: "Ouvert en ce moment",
        detail: `Ferme à ${formatHourFr(slot.close)}`,
        todayIndex,
      };
    }
  }

  // Check if there is a later slot today (e.g. before morning open or lunch break)
  const nextSlotToday = todaySchedule.slots.find(
    (slot) => currentMinutes < toMinutes(slot.open)
  );
  if (nextSlotToday) {
    const isLunchBreak =
      todaySchedule.slots.length > 1 &&
      todaySchedule.slots[0] !== nextSlotToday;
    return {
      isOpen: false,
      label: "Fermé en ce moment",
      detail: isLunchBreak
        ? `Réouvre aujourd'hui à ${formatHourFr(nextSlotToday.open)}`
        : `Ouvre aujourd'hui à ${formatHourFr(nextSlotToday.open)}`,
      todayIndex,
    };
  }

  // Find next open day within the next 7 days
  for (let offset = 1; offset <= 7; offset += 1) {
    const candidateIndex = (todayIndex + offset) % 7;
    const candidate = getScheduleByDayIndex(candidateIndex);
    if (candidate.slots.length > 0) {
      const nextOpen = formatHourFr(candidate.slots[0].open);
      const dayLabel =
        offset === 1 ? "demain" : candidate.dayName.toLowerCase();
      return {
        isOpen: false,
        label: "Fermé en ce moment",
        detail: `Ouvre ${dayLabel} à ${nextOpen}`,
        todayIndex,
      };
    }
  }

  return {
    isOpen: false,
    label: "Fermé en ce moment",
    detail: "Consultez nos horaires ci-dessous",
    todayIndex,
  };
}

export function OpenStatusBadge() {
  const [status, setStatus] = useState<ParisStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(computeParisSalonStatus(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!status) {
    return (
      <div
        className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-ivory px-3.5 py-1.5 text-xs font-medium text-stone-ink"
        aria-live="polite"
      >
        <span
          className="h-2 w-2 rounded-full bg-brass/50"
          aria-hidden="true"
        />
        <span>Horaires d&apos;ouverture · Heure de Paris</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
        status.isOpen
          ? "border-emerald-800/20 bg-emerald-950/[0.05] text-emerald-900"
          : "border-hairline bg-ivory text-stone-ink"
      }`}
      aria-live="polite"
    >
      <span className="inline-flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            status.isOpen ? "bg-emerald-600" : "bg-stone-400"
          }`}
          aria-hidden="true"
        />
        <span className="font-semibold text-espresso">{status.label}</span>
      </span>
      <span className="text-hairline" aria-hidden="true">
        •
      </span>
      <span className="text-stone-ink">{status.detail}</span>
    </div>
  );
}
