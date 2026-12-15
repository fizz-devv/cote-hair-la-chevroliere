import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Car,
  Check,
  Clock,
  Droplets,
  MapPin,
  Star,
} from "lucide-react";
import { SALON } from "@/lib/salon-data";

export const metadata: Metadata = {
  title: "Le salon & soins L'Oréal Professionnel",
  description:
    "Découvrez le salon Côté Hair Féminin Masculin à La Chevrolière depuis 2004 : coiffure mixte avec ou sans rendez-vous, partenariat L'Oréal Professionnel, accès centre-bourg et parking adapté.",
  alternates: {
    canonical: "/salon",
  },
  openGraph: {
    url: "/salon",
    title: `Le salon | ${SALON.name}`,
    description:
      "Implanté à La Chevrolière depuis 2004, salon partenaire L'Oréal Professionnel avec parking adapté à proximité.",
    images: [
      {
        url: "/images/salon-soin.jpg",
        width: 1200,
        height: 900,
        alt: `Soins capillaires ${SALON.partnerBrand} — ${SALON.name}`,
      },
    ],
  },
};

const LOREAL_CARE_ITEMS = [
  "Diagnostic capillaire personnalisé",
  "Shampoings professionnels adaptés à la nature du cheveu",
  "Masques capillaires ciblés",
  "Soins réparateurs des cheveux",
];

export default function SalonPage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — Présentation concise du salon + visuel d'ambiance */}
      <section className="border-b border-hairline bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
                Le salon · Depuis {SALON.foundingYear}
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-espresso sm:text-5xl">
                {SALON.name} à {SALON.address.city}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-stone-ink">
                Implanté au centre-bourg de {SALON.address.city} depuis{" "}
                {SALON.foundingYear}, le salon accueille femmes, hommes, adultes
                et enfants, avec ou sans rendez-vous.
              </p>
              <p className="mt-2.5 text-xs italic text-muted-ink">
                Présentation éditoriale et visuels d&apos;ambiance proposés à
                titre indicatif dans cette maquette — à valider et remplacer par
                les textes et photos du salon.
              </p>

              <div className="mt-6 inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-hairline bg-linen/80 px-4 py-2.5 text-sm">
                <Star
                  className="h-4 w-4 fill-brass text-brass"
                  aria-hidden="true"
                />
                <span className="font-semibold text-espresso">
                  {SALON.rating.display} / 5
                </span>
                <span className="text-stone-ink">
                  ({SALON.rating.count} avis · {SALON.rating.sourceLabel})
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure>
                <div className="overflow-hidden rounded-2xl border border-hairline bg-linen shadow-[0_24px_60px_-32px_rgba(28,25,23,0.18)]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/salon-soin.jpg"
                      alt="Rituel de soin capillaire — visuel d'ambiance pour Côté Hair Féminin Masculin"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
                <figcaption className="mt-2.5 text-right text-[11px] italic text-muted-ink">
                  {SALON.imageDisclaimer}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Partenariat vérifié L'Oréal Professionnel */}
      <section className="border-b border-hairline bg-linen/60 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-hairline bg-ivory p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-brass-soft px-3 py-1 text-xs font-medium text-brass-dark">
                  <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Partenaire officiel</span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-medium text-espresso sm:text-4xl">
                  {SALON.partnerBrand}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-ink">
                  Le salon utilise les gammes professionnelles{" "}
                  {SALON.partnerBrand} pour entretenir, protéger et réparer la
                  fibre capillaire.
                </p>
                <a
                  href={SALON.links.loreal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brass-dark underline decoration-brass/40 underline-offset-4 transition-colors hover:text-espresso"
                >
                  <span>Fiche officielle {SALON.partnerBrand}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="lg:col-span-7">
                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {LOREAL_CARE_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-hairline bg-linen/50 p-4 text-sm text-espresso"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brass"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 3 — Infos d'accès pratiques */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
                Accès pratique
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-espresso sm:text-4xl">
                Venir au salon en centre-bourg
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-espresso px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-brass-dark"
            >
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Voir les horaires &amp; itinéraire</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-hairline bg-linen/50 p-5">
              <div className="flex items-center gap-2.5 text-espresso">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold">Centre-bourg</h3>
              </div>
              <p className="mt-2 text-sm text-stone-ink">{SALON.address.full}</p>
            </div>

            <div className="rounded-2xl border border-hairline bg-linen/50 p-5">
              <div className="flex items-center gap-2.5 text-espresso">
                <Car
                  className="h-4 w-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold">Stationnement</h3>
              </div>
              <p className="mt-2 text-sm text-stone-ink">
                Parking adapté à proximité immédiate du salon.
              </p>
            </div>

            <div className="rounded-2xl border border-hairline bg-linen/50 p-5">
              <div className="flex items-center gap-2.5 text-espresso">
                <Accessibility
                  className="h-4 w-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold">Accessibilité</h3>
              </div>
              <p className="mt-2 text-sm text-stone-ink">
                Établissement référencé sur{" "}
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

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-stone-ink">
            <span className="font-semibold uppercase tracking-[0.16em] text-muted-ink">
              À proximité :
            </span>
            {SALON.communesDesservies.map((commune) => (
              <span
                key={commune}
                className="rounded-full border border-hairline bg-linen/70 px-3 py-1 font-medium text-stone-ink"
              >
                {commune}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
