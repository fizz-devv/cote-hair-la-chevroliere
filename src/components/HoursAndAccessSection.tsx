"use client";

import { useEffect, useState } from "react";
import {
  Accessibility,
  ArrowUpRight,
  Car,
  Clock,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { OPENING_HOURS, SALON } from "@/lib/salon-data";
import {
  OpenStatusBadge,
  computeParisSalonStatus,
} from "@/components/OpenStatusBadge";

export function HoursAndAccessSection() {
  const [todayIndex, setTodayIndex] = useState<number | null>(null);

  useEffect(() => {
    setTodayIndex(computeParisSalonStatus(new Date()).todayIndex);
  }, []);

  return (
    <section
      id="horaires-acces"
      className="scroll-mt-20 border-b border-hairline bg-linen/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
              Horaires &amp; Accès
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
              Venir au salon à {SALON.address.city}
            </h2>
          </div>
          <OpenStatusBadge />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Opening Hours Table */}
          <div className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between gap-3 border-b border-hairline pb-4">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-brass" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium text-espresso">
                  Horaires d&apos;ouverture
                </h3>
              </div>
              <span className="text-xs text-muted-ink">
                Avec ou sans RDV
              </span>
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
              Le salon est ouvert en{" "}
              <strong className="font-medium text-espresso">
                journée continue le vendredi (09h15 – 19h00)
              </strong>{" "}
              et le{" "}
              <strong className="font-medium text-espresso">
                samedi (09h00 – 16h30)
              </strong>
              . Pour toute demande de créneau technique, appelez le{" "}
              <a
                href={SALON.phone.href}
                className="font-semibold text-espresso underline decoration-brass/50 underline-offset-2 hover:text-brass-dark"
              >
                {SALON.phone.display}
              </a>
              .
            </p>
          </div>

          {/* NAP & Access Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5 border-b border-hairline pb-4">
                <MapPin className="h-4 w-4 text-brass" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium text-espresso">
                  Adresse &amp; contact
                </h3>
              </div>

              <address className="mt-5 not-italic">
                <p className="text-base font-semibold text-espresso">
                  {SALON.name}
                </p>
                <p className="mt-1 text-sm text-stone-ink">
                  {SALON.address.street}
                </p>
                <p className="text-sm text-stone-ink">
                  {SALON.address.postalCode} {SALON.address.city}
                </p>

                <div className="mt-4 flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <a
                    href={SALON.phone.href}
                    className="text-base font-semibold text-espresso transition-colors hover:text-brass-dark"
                  >
                    {SALON.phone.display}
                  </a>
                </div>
              </address>

              {/* Directions CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SALON.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-brass-dark"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Itinéraire Google Maps</span>
                </a>
                <a
                  href={SALON.links.openStreetMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-hairline bg-linen/70 px-5 py-3 text-sm font-medium text-espresso transition-colors hover:border-brass hover:bg-linen"
                >
                  <span>OpenStreetMap</span>
                  <ArrowUpRight className="h-4 w-4 text-brass" aria-hidden="true" />
                </a>
              </div>

              {/* Parking & Accessibility */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-hairline pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-xl bg-linen/60 p-3.5">
                  <Car
                    className="mt-0.5 h-4 w-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed text-stone-ink">
                    <p className="font-semibold text-espresso">Stationnement</p>
                    <p className="mt-0.5">
                      Parking adapté à proximité immédiate dans le centre-bourg.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-linen/60 p-3.5">
                  <Accessibility
                    className="mt-0.5 h-4 w-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed text-stone-ink">
                    <p className="font-semibold text-espresso">Accessibilité</p>
                    <p className="mt-0.5">
                      Référencé sur{" "}
                      <a
                        href={SALON.links.acceslibre}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brass-dark underline decoration-brass/40 underline-offset-2 hover:text-espresso"
                      >
                        Acceslibre
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Local catchment area */}
            <div className="mt-6 border-t border-hairline pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-ink">
                Communes desservies
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SALON.communesDesservies.map((commune) => (
                  <li
                    key={commune}
                    className="rounded-full border border-hairline bg-linen/70 px-3 py-1 text-xs font-medium text-stone-ink"
                  >
                    {commune}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
