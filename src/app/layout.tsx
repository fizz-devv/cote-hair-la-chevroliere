import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SALON, SITE_URL } from "@/lib/salon-data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SALON.name} — Coiffeur à La Chevrolière (44118)`,
    template: `%s | ${SALON.name}`,
  },
  description:
    "Salon de coiffure mixte à La Chevrolière depuis 2004 : coupes femmes, hommes et enfants, coloration, mèches, balayage, lissage, chignons, coiffure de mariée et soins L'Oréal Professionnel. 7 Rue Alfred Lemaître — 02 40 04 37 65.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: SALON.name,
    title: `${SALON.name} — Coiffeur à La Chevrolière`,
    description:
      "Salon de coiffure mixte femmes, hommes et enfants avec ou sans rendez-vous au 7 Rue Alfred Lemaître à La Chevrolière. Partenaire L'Oréal Professionnel, noté 4,7/5 (30 avis).",
    images: [
      {
        url: "/images/salon-hero.jpg",
        width: 1344,
        height: 756,
        alt: `${SALON.name} — Coiffeur à La Chevrolière`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SALON.name} — Coiffeur à La Chevrolière`,
    description:
      "Salon de coiffure mixte à La Chevrolière depuis 2004. Partenaire L'Oréal Professionnel. 7 Rue Alfred Lemaître — 02 40 04 37 65.",
    images: ["/images/salon-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory font-sans text-espresso antialiased selection:bg-brass-soft selection:text-espresso">
        <div
          role="note"
          className="border-b border-hairline bg-linen px-4 py-2 text-center text-[11px] leading-snug text-stone-ink sm:text-xs"
        >
          <span className="font-semibold text-espresso">
            Maquette de démonstration
          </span>{" "}
          — textes de présentation, prestations détaillées et visuels indicatifs
          à valider avec la gérante.
        </div>
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
