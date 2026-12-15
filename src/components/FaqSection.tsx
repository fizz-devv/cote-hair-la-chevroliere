"use client";

import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { FAQ_ITEMS, SALON } from "@/lib/salon-data";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="questions"
      className="scroll-mt-20 bg-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
            Informations pratiques
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
            Questions fréquentes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-ink">
            Tout savoir avant votre visite chez {SALON.name} à{" "}
            {SALON.address.city}.
          </p>
        </div>

        <div className="mt-10 divide-y divide-hairline rounded-2xl border border-hairline bg-linen/45">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="px-5 sm:px-7">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-espresso transition-colors hover:text-brass-dark"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brass transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-relaxed text-stone-ink"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-hairline bg-linen/70 p-6 text-center sm:p-8">
          <p className="font-serif text-2xl font-medium text-espresso">
            Une autre question ou une demande de rendez-vous ?
          </p>
          <p className="mt-2 text-sm text-stone-ink">
            L&apos;équipe vous répond directement par téléphone pendant les
            horaires d&apos;ouverture du salon.
          </p>
          <div className="mt-5">
            <a
              href={SALON.phone.href}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-brass-dark"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Appeler le {SALON.phone.display}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
