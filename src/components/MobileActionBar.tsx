import { Navigation, Phone } from "lucide-react";
import { SALON } from "@/lib/salon-data";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-hairline bg-ivory/95 px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.18)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={SALON.phone.href}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-espresso px-4 py-3 text-sm font-medium text-ivory transition-colors active:bg-brass-dark"
          aria-label={`Appeler le salon au ${SALON.phone.display}`}
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={SALON.links.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-espresso/20 bg-linen px-4 py-3 text-sm font-medium text-espresso transition-colors active:border-brass"
          aria-label="Ouvrir l'itinéraire vers le salon sur Google Maps"
        >
          <Navigation
            className="h-4 w-4 shrink-0 text-brass"
            aria-hidden="true"
          />
          <span>Itinéraire</span>
        </a>
      </div>
    </div>
  );
}
