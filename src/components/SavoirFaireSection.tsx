import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SALON } from "@/lib/salon-data";

const PILLARS = [
  {
    title: "Diagnostic capillaire personnalisé",
    description:
      "Avant chaque coupe, coloration ou rituel de soin, un point précis est réalisé sur la sensibilité et les besoins de vos cheveux.",
  },
  {
    title: "Soins réparateurs L'Oréal Professionnel",
    description:
      "En tant que salon partenaire L'Oréal Professionnel, nous sélectionnons des shampoings, masques et soins réparateurs professionnels.",
  },
  {
    title: "Un salon mixte pour toute la famille",
    description:
      "Femmes, hommes, adultes et enfants sont accueillis dans le même esprit d'attention, avec ou sans rendez-vous.",
  },
  {
    title: `Implanté à ${SALON.address.city} depuis ${SALON.foundingYear}`,
    description:
      "Une présence locale de plus de vingt ans au cœur du bourg, reconnue par une note publique de 4,7 / 5 sur 30 avis.",
  },
];

export function SavoirFaireSection() {
  return (
    <section
      id="savoir-faire"
      className="scroll-mt-20 border-b border-hairline bg-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Visual */}
          <div className="lg:col-span-5">
            <figure>
              <div className="overflow-hidden rounded-2xl border border-hairline bg-linen shadow-[0_24px_60px_-32px_rgba(28,25,23,0.2)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/salon-soin.jpg"
                    alt="Rituel de soin capillaire — visuel d'ambiance pour Côté Hair Féminin Masculin"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <figcaption className="mt-2.5 text-left text-[11px] italic text-muted-ink">
                {SALON.imageDisclaimer}
              </figcaption>
            </figure>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
              Savoir-faire &amp; Partenariat
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl lg:text-[2.65rem]">
              Salon partenaire {SALON.partnerBrand} à {SALON.address.city}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-ink">
              Chez{" "}
              <strong className="font-medium text-espresso">
                {SALON.name}
              </strong>
              , la qualité du résultat repose sur la maîtrise technique et le
              respect de la fibre capillaire, grâce aux protocoles professionnels{" "}
              <strong className="font-medium text-espresso">
                {SALON.partnerBrand}
              </strong>
              .
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-hairline/90 bg-linen/50 p-5"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brass"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-espresso">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-ink sm:text-[13px]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SALON.links.loreal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brass-dark underline decoration-brass/40 underline-offset-4 transition-colors hover:text-espresso hover:decoration-espresso"
              >
                <span>Consulter la fiche officielle L&apos;Oréal Professionnel</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
