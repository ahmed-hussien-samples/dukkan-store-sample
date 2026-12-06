# Dukkan — sample store (Next.js)

A complete multi-page store template: home, shop with filters, product pages, about,
shipping and returns, contact with a form, photo credits.

## Stack

- Next.js 16 App Router, React 19, TypeScript.
- Locale routing: `/en/...` and `/ar/...` are real routes (`app/[locale]/...`), rendered
  server-side with `dir="rtl"` and an Arabic type pairing. No client-side string swap.
- Design system: `styles/globals.css`, hand-written tokens and components (Fraunces +
  Manrope, cream paper, terracotta accent, square corners, hairline rules).
- Light and dark: CSS variables, a stored preference, and no flash on first paint.
- Cart state is client-side (localStorage) so the template runs on any host.

## Run

    npm install
    npm run dev        # http://localhost:3000 -> redirects to /en
    npm run build      # production build (SSR/SSG, 30 prerendered pages)
    npm start

## Deploy modes

The same code ships either way:

- Node host (Workers/OpenNext, Render, Vercel, a VPS): `npm run build && npm start`.
- Host without Node: `NEXT_OUTPUT=export npm run build` writes static files to `out/`.
  Every route is pre-rendered (generateStaticParams on locale and product slug), so the
  export is complete. Redirect `/` to `/en` on that host, since `next.config` redirects
  are ignored in export mode.

## Content

`lib/content.ts` holds products, categories and copy in both languages. Swap the
`public/img/*.jpg` photos for a real catalogue and the store is ready for a client.
Photos are openly licensed; see the credits page.
