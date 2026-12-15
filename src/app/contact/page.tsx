import type { Metadata } from "next";
import {
  ArrowUpRight,
  Car,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { OpeningHoursCard } from "@/components/OpeningHoursCard";
import { SALON } from "@/lib/salon-data";

export const metadata: Metadata = {
  title: "Contact, horaires & accès à La Chevrolière",
  description:
    "Horaires d'ouverture, téléphone et itinéraire du salon Côté Hair Féminin Masculin : 7 Rue Alfred Lemaître, 44118 La Chevrolière — 02 40 04 37 65. Journée continue vendredi et samedi.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
    title: `Contact, horaires & accès | ${SALON.name}`,
    description:
      "7 Rue Alfred Lemaître, 44118 La Chevrolière — 02 40 04 37 65. Ouvert du mardi au samedi (journée continue vendredi et samedi).",
  },
};

export default function ContactPage() {
  return (
    <main id="contenu-principal" className="flex-1 bg-linen/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
            Horaires &amp; coordonnées
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-espresso sm:text-5xl">
            Contact &amp; accès à {SALON.address.city}
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Bloc 1 — Horaires dynamiques */}
          <div className="lg:col-span-6">
            <OpeningHoursCard />
          </div>

          {/* Bloc 2 — Coordonnées NAP exactes, note, appel & itinéraire */}
          <section className="flex flex-col justify-between rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5 border-b border-hairline pb-4">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-2xl font-medium text-espresso">
                  Coordonnées du salon
                </h2>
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
                    className="whitespace-nowrap text-base font-semibold text-espresso transition-colors hover:text-brass-dark"
                  >
                    {SALON.phone.display}
                  </a>
                </div>
              </address>

              <div className="mt-5 inline-flex flex-wrap items-center gap-2.5 rounded-xl border border-hairline bg-linen/70 px-3.5 py-2 text-sm">
                <Star
                  className="h-4 w-4 fill-brass text-brass"
                  aria-hidden="true"
                />
                <span className="font-semibold text-espresso">
                  {SALON.rating.display} / 5
                </span>
                <span className="text-stone-ink">
                  ({SALON.rating.count} avis)
                </span>
                <span className="text-xs text-muted-ink">
                  · {SALON.rating.sourceLabel}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SALON.phone.href}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-espresso px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-brass-dark"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appeler · {SALON.phone.display}</span>
                </a>
                <a
                  href={SALON.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-espresso/20 bg-linen/70 px-5 py-3 text-sm font-medium text-espresso transition-colors hover:border-brass hover:bg-linen"
                >
                  <Navigation
                    className="h-4 w-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <span>Itinéraire Google Maps</span>
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5 text-xs text-stone-ink">
              <p className="flex items-center gap-2">
                <Car
                  className="h-4 w-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <span>Parking adapté à proximité · Centre-bourg</span>
              </p>
              <a
                href={SALON.links.openStreetMap}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-brass-dark underline decoration-brass/40 underline-offset-2 hover:text-espresso"
              >
                <span>OpenStreetMap</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
