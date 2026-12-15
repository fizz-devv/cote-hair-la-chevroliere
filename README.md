# Côté Hair Féminin Masculin — La Chevrolière (44118)

Site vitrine local mobile-first pour **Côté Hair Féminin Masculin** (`Côté'hair`), salon de coiffure mixte implanté au **7 Rue Alfred Lemaître, 44118 La Chevrolière** depuis 2004.

## Stack technique

- **Next.js 15** (App Router) & **React 19**
- **TypeScript** strict
- **Tailwind CSS v4**
- **Lucide React**
- Polices optimisées via `next/font/google` (`Cormorant Garamond` + `Plus Jakarta Sans`)
- SEO local : métadonnées complètes, balise canonique, Open Graph, `robots.ts`, `sitemap.ts` et données structurées JSON-LD `HairSalon`

## Développement local

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run start
```

Variable d'environnement optionnelle :
- `NEXT_PUBLIC_SITE_URL` : URL publique du site (par défaut `https://cote-hair-la-chevroliere.vercel.app`).
