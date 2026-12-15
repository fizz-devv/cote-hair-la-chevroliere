"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SALON } from "@/lib/salon-data";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 flex-col leading-none whitespace-nowrap"
          aria-label={`${SALON.name} — Retour à l'accueil`}
        >
          <span className="whitespace-nowrap font-serif text-2xl font-semibold tracking-tight text-espresso transition-colors group-hover:text-brass sm:text-[1.65rem]">
            Côté Hair
          </span>
          <span className="mt-0.5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
            Féminin · Masculin
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  active
                    ? "text-espresso after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brass"
                    : "text-stone-ink hover:text-espresso"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href={SALON.phone.href}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-espresso px-4 py-2.5 text-xs font-medium tracking-wide text-ivory transition-colors hover:bg-brass-dark sm:px-5 sm:text-sm"
            aria-label={`Appeler le salon au ${SALON.phone.display}`}
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap sm:inline">
              {SALON.phone.display}
            </span>
            <span className="whitespace-nowrap sm:hidden">Appeler</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-linen/70 text-espresso transition-colors hover:border-brass hover:text-brass md:hidden"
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
          className="border-t border-hairline bg-ivory px-4 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-hairline/70">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                      active
                        ? "text-brass-dark"
                        : "text-espresso hover:text-brass"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-brass"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-col gap-1 border-t border-hairline pt-4 text-xs text-stone-ink">
            <p className="font-medium text-espresso">{SALON.address.full}</p>
            <p>Avec ou sans rendez-vous · Depuis {SALON.foundingYear}</p>
          </div>
        </nav>
      )}
    </header>
  );
}
