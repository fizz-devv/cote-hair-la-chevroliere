import Image from "next/image";
import { Clock, MapPin, Phone, Sparkles, Star, Users } from "lucide-react";
import { SALON } from "@/lib/salon-data";

const REASSURANCE_ITEMS = [
  {
    icon: Sparkles,
    title: `Depuis ${SALON.foundingYear}`,
    subtitle: "Salon ancré au cœur de La Chevrolière",
  },
  {
    icon: Users,
    title: "Femmes, hommes & enfants",
    subtitle: "Salon de coiffure mixte et familial",
  },
  {
    icon: Clock,
    title: "Avec ou sans rendez-vous",
    subtitle: "Journée continue vendredi & samedi",
  },
  {
    icon: MapPin,
    title: SALON.partnerBrand,
    subtitle: "Diagnostic & soins capillaires",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-ivory">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Left Column */}
          <div className="flex flex-col items-start lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brass/30 bg-linen px-3.5 py-1.5 text-xs font-medium tracking-wide text-brass-dark">
              <span
                className="h-1.5 w-1.5 rounded-full bg-brass"
                aria-hidden="true"
              />
              <span>
                {SALON.address.city} • Depuis {SALON.foundingYear}
              </span>
            </div>

            <h1 className="mt-6 font-serif text-[2.65rem] font-medium leading-[1.06] tracking-tight text-espresso sm:text-5xl lg:text-[3.55rem]">
              {SALON.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-ink sm:text-lg">
              Votre salon de coiffure mixte au centre-bourg de{" "}
              <strong className="font-medium text-espresso">
                {SALON.address.city}
              </strong>
              . Coupes femmes, hommes et enfants, couleur, balayage, chignons et
              soins capillaires{" "}
              <strong className="font-medium text-espresso">
                {SALON.partnerBrand}
              </strong>
              , avec ou sans rendez-vous.
            </p>

            {/* Verified Rating Block — strictly factual, zero invented reviews */}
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
              <span className="hidden text-hairline sm:inline" aria-hidden="true">
                |
              </span>
              <span className="text-xs text-muted-ink">
                {SALON.rating.sourceLabel}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={SALON.phone.href}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-espresso px-6 py-3.5 text-sm font-medium tracking-wide text-ivory shadow-sm transition-colors hover:bg-brass-dark"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Appeler · {SALON.phone.display}</span>
              </a>
              <a
                href="#horaires-acces"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-espresso/20 bg-ivory px-6 py-3.5 text-sm font-medium text-espresso transition-colors hover:border-brass hover:bg-linen"
              >
                <Clock className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <span>Horaires &amp; accès</span>
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs text-muted-ink sm:text-sm">
              <MapPin
                className="h-4 w-4 shrink-0 text-brass"
                aria-hidden="true"
              />
              <span>{SALON.address.full} · Parking adapté à proximité</span>
            </p>
          </div>

          {/* Editorial Right Column — Framed Hero Visual */}
          <div className="lg:col-span-6">
            <figure className="relative">
              <div className="overflow-hidden rounded-2xl border border-hairline bg-linen shadow-[0_24px_60px_-30px_rgba(28,25,23,0.22)]">
                <div className="relative aspect-[16/10] w-full sm:aspect-[16/10] lg:aspect-[5/4]">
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

        {/* Verified Highlights Bar */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {REASSURANCE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-xl bg-linen/55 p-4 ring-1 ring-hairline/70"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ivory text-brass ring-1 ring-hairline">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-espresso">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-stone-ink">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
