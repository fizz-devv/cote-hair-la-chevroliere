import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Droplets,
  MapPin,
  Phone,
  Scissors,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { SALON, buildHairSalonJsonLd } from "@/lib/salon-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: `Depuis ${SALON.foundingYear} à ${SALON.address.city}`,
    description: `Salon indépendant implanté au centre-bourg (${SALON.address.street}).`,
  },
  {
    icon: Users,
    title: "Mixte, avec ou sans RDV",
    description:
      "Femmes, hommes et enfants. Journée continue vendredi et samedi.",
  },
  {
    icon: Droplets,
    title: `Soins ${SALON.partnerBrand}`,
    description:
      "Diagnostic capillaire, shampoings, masques et soins réparateurs.",
  },
];

export default function HomePage() {
  const jsonLd = buildHairSalonJsonLd();

  return (
    <main id="contenu-principal" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Bloc 1 — Hero */}
      <section className="border-b border-hairline bg-ivory">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col items-start lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-brass/30 bg-linen px-3.5 py-1.5 text-xs font-medium tracking-wide text-brass-dark">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-brass"
                  aria-hidden="true"
                />
                <span>
                  {SALON.address.city} · Depuis {SALON.foundingYear}
                </span>
              </p>

              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-espresso sm:text-5xl lg:text-[3.25rem]">
                {SALON.name}
                <span className="mt-2 block text-2xl font-normal italic text-brass-dark sm:text-3xl">
                  <span className="sr-only"> — </span>
                  Coiffeur à {SALON.address.city}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-ink sm:text-lg">
                Salon de coiffure mixte femmes, hommes et enfants depuis{" "}
                {SALON.foundingYear}, avec ou sans rendez-vous. Salon partenaire{" "}
                <strong className="font-medium text-espresso">
                  {SALON.partnerBrand}
                </strong>
                .
              </p>

              <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-hairline bg-linen/80 px-4 py-2.5">
                <div
                  className="flex items-center gap-0.5 text-brass"
                  aria-label={`Note moyenne de ${SALON.rating.display} sur 5`}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-brass text-brass"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <div className="flex items-baseline gap-1.5 text-sm">
                  <span className="font-semibold text-espresso">
                    {SALON.rating.display} / 5
                  </span>
                  <span className="text-stone-ink">
                    ({SALON.rating.count} avis)
                  </span>
                </div>
                <span
                  className="hidden text-hairline sm:inline"
                  aria-hidden="true"
                >
                  |
                </span>
                <span className="text-xs text-muted-ink">
                  {SALON.rating.sourceLabel}
                </span>
              </div>

              <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-nowrap sm:items-center">
                <a
                  href={SALON.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-espresso px-6 py-3.5 text-sm font-medium tracking-wide text-ivory shadow-sm transition-colors hover:bg-brass-dark"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appeler · {SALON.phone.display}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-espresso/20 bg-ivory px-6 py-3.5 text-sm font-medium text-espresso transition-colors hover:border-brass hover:bg-linen"
                >
                  <Clock
                    className="h-4 w-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <span>Horaires &amp; accès</span>
                </Link>
              </div>

              <p className="mt-5 flex items-center gap-2 text-xs text-muted-ink sm:text-sm">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <span>{SALON.address.full}</span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure>
                <div className="overflow-hidden rounded-2xl border border-hairline bg-linen shadow-[0_24px_60px_-30px_rgba(28,25,23,0.2)]">
                  <div className="relative aspect-[16/10] w-full lg:aspect-[5/4]">
                    <Image
                      src="/images/salon-hero.jpg"
                      alt="Ambiance lumineuse d'un salon de coiffure — illustration pour Côté Hair Féminin Masculin à La Chevrolière"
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

      {/* Bloc 2 — 3 points forts directs */}
      <section className="border-b border-hairline bg-linen/60 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-hairline bg-ivory p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-linen/80 text-brass">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-espresso">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-ink">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Aperçu rapide (2 cartes d'orientation) */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              href="/prestations"
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-linen/50 p-7 transition-colors hover:border-brass/70 hover:bg-linen/80 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                    Carte du salon
                  </span>
                  <Scissors
                    className="h-5 w-5 text-brass"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-4 font-serif text-3xl font-medium text-espresso">
                  Prestations coiffure
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-ink">
                  Coupes femme, homme et enfant, coloration, mèches, balayage,
                  lissage, permanente, extensions, chignons, coiffure de mariée
                  et soins capillaires.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brass-dark transition-colors group-hover:text-espresso">
                <span>Voir les prestations</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              href="/salon"
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-linen/50 p-7 transition-colors hover:border-brass/70 hover:bg-linen/80 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                    Savoir-faire &amp; accès
                  </span>
                  <MapPin className="h-5 w-5 text-brass" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-serif text-3xl font-medium text-espresso">
                  Découvrir le salon
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-ink">
                  L&apos;esprit du salon à {SALON.address.city} depuis{" "}
                  {SALON.foundingYear}, notre partenariat {SALON.partnerBrand},
                  l&apos;accès en centre-bourg et le parking adapté à proximité.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brass-dark transition-colors group-hover:text-espresso">
                <span>Découvrir le salon</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
