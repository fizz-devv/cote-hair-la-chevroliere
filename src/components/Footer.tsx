import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SALON } from "@/lib/salon-data";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-espresso pb-28 pt-12 text-ivory/85 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium text-ivory">
              {SALON.name}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-brass-soft">
              Salon de coiffure mixte · Depuis {SALON.foundingYear}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/70">
              Femmes, hommes et enfants — avec ou sans rendez-vous. Partenaire{" "}
              {SALON.partnerBrand}.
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
                  className="whitespace-nowrap font-medium text-ivory transition-colors hover:text-brass-soft"
                >
                  {SALON.phone.display}
                </a>
              </p>
            </address>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Navigation
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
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

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SALON.name} ({SALON.shortName}) —{" "}
            {SALON.address.city} · Depuis {SALON.foundingYear}
          </p>
          <p>
            Maquette de démonstration — textes, prestations détaillées et
            visuels indicatifs à valider avec la gérante.
          </p>
        </div>
      </div>
    </footer>
  );
}
