import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { SALON } from "@/lib/salon-data";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-espresso pb-28 pt-14 text-ivory/85 md:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium text-ivory">
              {SALON.name}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-brass-soft">
              Salon de coiffure mixte · Depuis {SALON.foundingYear}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
              Femmes, hommes et enfants — coupes, coloration, balayage,
              lissage, chignons, coiffure de mariée et soins{" "}
              {SALON.partnerBrand}, avec ou sans rendez-vous.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Coordonnées
            </p>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-ivory/80">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brass-soft"
                  aria-hidden="true"
                />
                <span>{SALON.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-brass-soft"
                  aria-hidden="true"
                />
                <a
                  href={SALON.phone.href}
                  className="font-medium text-ivory transition-colors hover:text-brass-soft"
                >
                  {SALON.phone.display}
                </a>
              </p>
            </address>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Liens utiles
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/75">
              <li>
                <Link
                  href="/#prestations"
                  className="transition-colors hover:text-ivory"
                >
                  Prestations
                </Link>
              </li>
              <li>
                <Link
                  href="/#savoir-faire"
                  className="transition-colors hover:text-ivory"
                >
                  Savoir-faire &amp; Soins
                </Link>
              </li>
              <li>
                <Link
                  href="/#horaires-acces"
                  className="transition-colors hover:text-ivory"
                >
                  Horaires &amp; Accès
                </Link>
              </li>
              <li>
                <a
                  href={SALON.links.loreal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  Fiche L&apos;Oréal Professionnel
                </a>
              </li>
              <li>
                <a
                  href={SALON.links.acceslibre}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  Fiche Acceslibre
                </a>
              </li>
              <li>
                <Link
                  href="/mentions-legales"
                  className="transition-colors hover:text-ivory"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SALON.name} ({SALON.shortName}) —{" "}
            {SALON.address.city}
          </p>
          <p>
            Maquette de prévisualisation conçue à partir des informations
            publiques vérifiées.
          </p>
        </div>
      </div>
    </footer>
  );
}
