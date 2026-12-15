import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  Clock,
  Crown,
  Droplets,
  Info,
  Phone,
  Scissors,
  Sparkles,
  Sun,
} from "lucide-react";
import { SALON, SERVICE_UNIVERSES } from "@/lib/salon-data";

export const metadata: Metadata = {
  title: "Prestations coiffure à La Chevrolière",
  description:
    "Prestations coiffure chez Côté Hair Féminin Masculin à La Chevrolière : coupes femme, homme et enfant, coloration, mèches, balayage, lissage, permanente, extensions, chignons, coiffure de mariée et soins L'Oréal Professionnel.",
  alternates: {
    canonical: "/prestations",
  },
  openGraph: {
    url: "/prestations",
    title: `Prestations coiffure | ${SALON.name}`,
    description:
      "Coupes femme, homme et enfant, coloration, balayage, lissage, extensions, chignons, coiffure de mariée et soins L'Oréal Professionnel à La Chevrolière.",
  },
};

const UNIVERSE_ICONS: Record<string, typeof Scissors> = {
  "coupes-coiffage": Scissors,
  "couleur-lumiere": Sun,
  "forme-extensions": Sparkles,
  "soins-diagnostic": Droplets,
  "mariage-chignons": Crown,
};

export default function PrestationsPage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — En-tête court */}
      <section className="border-b border-hairline bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
            Carte des prestations
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-espresso sm:text-5xl">
            Prestations coiffure à {SALON.address.city}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-ink">
            Accueil femmes, hommes et enfants, avec ou sans rendez-vous, au{" "}
            {SALON.address.street}.
          </p>
          <p className="mt-3 max-w-2xl text-xs italic text-muted-ink">
            Liste de prestations présentée à titre indicatif dans cette maquette
            (d&apos;après les annuaires publics) — à confirmer et personnaliser
            avec la gérante avant mise en ligne officielle.
          </p>
        </div>
      </section>

      {/* Bloc 2 — Grille des prestations vérifiées + encart tarifs sobre */}
      <section className="bg-linen/60 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_UNIVERSES.map((universe) => {
              const Icon = UNIVERSE_ICONS[universe.id] ?? Scissors;
              return (
                <article
                  key={universe.id}
                  className="flex flex-col rounded-2xl border border-hairline bg-ivory p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif text-xl italic text-brass">
                      {universe.number}
                    </span>
                    <div className="flex items-center gap-2">
                      {universe.badge && (
                        <span className="rounded-full bg-brass-soft px-2.5 py-1 text-[11px] font-medium text-brass-dark">
                          {universe.badge}
                        </span>
                      )}
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-linen/70 text-espresso">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  <h2 className="mt-5 font-serif text-2xl font-medium text-espresso">
                    {universe.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-ink">
                    {universe.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-hairline/80 pt-5">
                    {universe.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-espresso"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brass"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}

            {/* Encart tarifs sobre — zéro tarif inventé en € */}
            <aside className="flex flex-col justify-between rounded-2xl border border-brass/35 bg-espresso p-6 text-ivory sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-soft">
                    Tarifs
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-ivory/5 text-brass-soft">
                    <Info className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <h2 className="mt-5 font-serif text-2xl font-medium text-ivory">
                  Tarifs communiqués au salon ou par téléphone après diagnostic
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  Les tarifs dépendent de la prestation souhaitée, de la
                  longueur et de la nature de vos cheveux. Appelez le salon pour
                  tout renseignement ou prise de rendez-vous.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-ivory/15 pt-5">
                <a
                  href={SALON.phone.href}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ivory px-5 py-3 text-sm font-medium text-espresso transition-colors hover:bg-brass-soft"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-brass-dark"
                    aria-hidden="true"
                  />
                  <span>Appeler · {SALON.phone.display}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ivory/25 px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:border-brass-soft hover:text-brass-soft"
                >
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Voir les horaires</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
