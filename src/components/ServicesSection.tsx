import {
  Check,
  Crown,
  Droplets,
  Info,
  Phone,
  Scissors,
  Sparkles,
  Sun,
} from "lucide-react";
import { SALON, SERVICE_UNIVERSES } from "@/lib/salon-data";

const UNIVERSE_ICONS: Record<string, typeof Scissors> = {
  "coupes-coiffage": Scissors,
  "couleur-lumiere": Sun,
  "forme-extensions": Sparkles,
  "soins-diagnostic": Droplets,
  "mariage-chignons": Crown,
};

export function ServicesSection() {
  return (
    <section
      id="prestations"
      className="scroll-mt-20 border-b border-hairline bg-linen/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
              Carte des prestations
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
              Une coiffure sur mesure pour chaque envie
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-stone-ink">
            Femmes, hommes et enfants : chaque rendez-vous débute par une écoute
            attentive et un diagnostic adapté à la nature de vos cheveux.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_UNIVERSES.map((universe) => {
            const Icon = UNIVERSE_ICONS[universe.id] ?? Scissors;
            return (
              <article
                key={universe.id}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-ivory p-6 transition-colors hover:border-brass/60 sm:p-7"
              >
                <div>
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

                  <h3 className="mt-5 font-serif text-2xl font-medium text-espresso">
                    {universe.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-ink">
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
                </div>
              </article>
            );
          })}

          {/* Transparent Pricing Card — strictly zero invented euro prices */}
          <aside className="flex flex-col justify-between rounded-2xl border border-brass/35 bg-espresso p-6 text-ivory sm:p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-soft">
                  Transparence tarifaire
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-ivory/5 text-brass-soft">
                  <Info className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <h3 className="mt-5 font-serif text-2xl font-medium text-ivory">
                Tarifs communiqués sur diagnostic
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                Parce que chaque chevelure est unique, les tarifs exacts sont
                communiqués directement au salon ou par téléphone après un
                diagnostic personnalisé selon la longueur, la technique et le
                soin souhaités.
              </p>
            </div>

            <div className="mt-6 border-t border-ivory/15 pt-5">
              <a
                href={SALON.phone.href}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ivory px-5 py-3 text-sm font-medium text-espresso transition-colors hover:bg-brass-soft"
              >
                <Phone className="h-4 w-4 shrink-0 text-brass-dark" aria-hidden="true" />
                <span>Appeler · {SALON.phone.display}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
