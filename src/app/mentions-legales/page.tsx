import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SALON } from "@/lib/salon-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales et informations sur la maquette de prévisualisation de ${SALON.name} à ${SALON.address.city}.`,
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-brass-dark transition-colors hover:text-espresso"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l&apos;accueil</span>
        </Link>

        <h1 className="mt-6 font-serif text-4xl font-medium tracking-tight text-espresso sm:text-5xl">
          Mentions légales
        </h1>
        <p className="mt-3 text-sm text-stone-ink">
          Informations légales relatives à l&apos;établissement présenté et à la
          présente maquette de prévisualisation.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-stone-ink">
          <section className="rounded-2xl border border-brass/35 bg-linen/70 p-6">
            <h2 className="font-serif text-2xl font-medium text-espresso">
              Avertissement — Maquette de prévisualisation
            </h2>
            <p className="mt-3">
              Ce site est une{" "}
              <strong className="font-medium text-espresso">
                maquette de prévisualisation
              </strong>{" "}
              réalisée exclusivement à partir d&apos;informations publiques
              vérifiées concernant le salon{" "}
              <strong className="font-medium text-espresso">
                {SALON.name}
              </strong>
              . Les photographies affichées sont des visuels d&apos;ambiance
              provisoires destinés à être remplacés par les photographies
              officielles du salon. L&apos;ensemble des informations (horaires,
              adresse exacte, grille tarifaire, coordonnées de contact et
              mentions d&apos;hébergement définitives) fera l&apos;objet
              d&apos;une validation par la direction du salon avant toute mise
              en ligne officielle.
            </p>
          </section>

          <section className="border-t border-hairline pt-7">
            <h2 className="font-serif text-2xl font-medium text-espresso">
              Établissement présenté
            </h2>
            <dl className="mt-4 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-espresso">Nom commercial :</dt>
                <dd>
                  {SALON.name} ({SALON.shortName})
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-espresso">
                  Entité légale (entreprise individuelle) :
                </dt>
                <dd>{SALON.legalEntity}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-espresso">SIREN :</dt>
                <dd>{SALON.siren}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-espresso">Activité / NAF :</dt>
                <dd>
                  {SALON.nafCode} — {SALON.nafLabel} (activité créée en{" "}
                  {SALON.foundingYear})
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-espresso">Adresse :</dt>
                <dd>{SALON.address.full}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-espresso">Téléphone :</dt>
                <dd>
                  <a
                    href={SALON.phone.href}
                    className="font-medium text-brass-dark underline decoration-brass/40 underline-offset-2 hover:text-espresso"
                  >
                    {SALON.phone.display}
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section className="border-t border-hairline pt-7">
            <h2 className="font-serif text-2xl font-medium text-espresso">
              Hébergement de la prévisualisation
            </h2>
            <p className="mt-3">
              Cette prévisualisation technique est hébergée sur une plateforme
              cloud statique/serverless (Vercel ou Cloudflare Pages) aux fins de
              démonstration uniquement. Les coordonnées de l&apos;hébergeur
              définitif et du directeur de publication seront renseignées lors
              de la mise en production validée.
            </p>
          </section>

          <section className="border-t border-hairline pt-7">
            <h2 className="font-serif text-2xl font-medium text-espresso">
              Données personnelles &amp; cookies
            </h2>
            <p className="mt-3">
              Cette maquette vitrine ne collecte aucune donnée personnelle via
              formulaire et ne dépose aucun cookie publicitaire ni traceur de
              suivi comportemental. Les appels téléphoniques et demandes
              d&apos;itinéraire s&apos;effectuent directement depuis votre
              appareil.
            </p>
          </section>

          <section className="border-t border-hairline pt-7">
            <h2 className="font-serif text-2xl font-medium text-espresso">
              Propriété intellectuelle
            </h2>
            <p className="mt-3">
              Les marques citées, notamment {SALON.partnerBrand}, demeurent la
              propriété exclusive de leurs détenteurs respectifs.
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
