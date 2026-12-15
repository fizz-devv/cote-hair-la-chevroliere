"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { SALON } from "@/lib/salon-data";

const NAV_LINKS = [
  { href: "/#prestations", label: "Prestations" },
  { href: "/#savoir-faire", label: "Savoir-faire" },
  { href: "/#horaires-acces", label: "Horaires & Accès" },
  { href: "/#questions", label: "Questions" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex flex-col leading-none"
          aria-label={`${SALON.name} — Retour à l'accueil`}
        >
          <span className="font-serif text-2xl font-semibold tracking-tight text-espresso transition-colors group-hover:text-brass sm:text-[1.65rem]">
            Côté Hair
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
            Féminin · Masculin
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-ink transition-colors hover:text-espresso"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SALON.phone.href}
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2.5 text-xs font-medium tracking-wide text-ivory transition-colors hover:bg-brass-dark sm:px-5 sm:text-sm"
            aria-label={`Appeler le salon au ${SALON.phone.display}`}
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{SALON.phone.display}</span>
            <span className="sm:hidden">Appeler</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-linen/70 text-espresso transition-colors hover:border-brass hover:text-brass md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-hairline bg-ivory px-4 pb-6 pt-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-hairline/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 text-base font-medium text-espresso transition-colors hover:text-brass"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-hairline pt-4 text-xs text-stone-ink">
            <p className="font-medium text-espresso">{SALON.address.full}</p>
            <p>Avec ou sans rendez-vous · Depuis {SALON.foundingYear}</p>
          </div>
        </nav>
      )}
    </header>
  );
}
