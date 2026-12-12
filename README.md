# Brik AI landing page

Build beyond imagination. React, Vite, TypeScript, Tailwind CSS v4, Lucide.

```sh
npm ci
npm run dev      # local dev server
npm test         # Vitest + Testing Library
npm run build    # type-check, then static output in dist/
```

## Before you publish

1. **Links.** Download, documentation, GitHub, privacy and terms are all `null` in
   `src/config/links.ts`. Until set, they render as buttons that say "Link not published yet".
2. **Product previews.** The desktop app and plugin shown on the page are designed mock-ups
   with a sample project ("Coin Rush"), not screenshots. Check them against the real product.
3. **Claims to confirm.** The previews and copy show a model picker, quick actions
   (Explain, Find bugs, Trace callers), apply/reject per change, and a plugin that reads the
   selected script. Remove anything the product does not do.
4. **Model names** are deliberately generic ("Provider A"). Replace them in
   `src/showcase/session.tsx` once the supported providers are final.
5. **Footer.** Includes a "not affiliated with Roblox Corporation" line. Adjust if that is wrong.

## Layout

```
src/
  config/     external URLs
  components/ nav, footer, logo, shared controls
  showcase/   desktop app, Studio plugin, Studio window, shared session state
  sections/   one file per page section
  test/       behaviour tests
```

The logo is the supplied PNG, cropped to the mark and resized. Nothing is redrawn.
Fonts (Geist, Geist Mono) are bundled, so the page makes no third-party requests.

## Deploying

The site is served by the Cloudflare Worker `brikai` (static assets from `dist/`, see `wrangler.jsonc`).

```sh
npm run build && npx wrangler deploy
```

The manual **Deploy** workflow does the same from GitHub; add `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID` as repository secrets first.
