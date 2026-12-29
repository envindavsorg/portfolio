# CLAUDE.md

Le portfolio de Florin : une seule page, en français à `/` et en anglais à `/en`.
Next.js 16 exporte des fichiers dans `out/`, Cloudflare Workers les sert.

## Commandes

```bash
pnpm dev       # http://localhost:1408
pnpm build     # next build, puis scripts/clean-html.ts ; résultat dans out/
pnpm preview   # sert out/ avec wrangler, _headers et _redirects compris
pnpm types
pnpm check     # biome ; pnpm fix corrige
pnpm test      # Playwright sur out/ : lancer pnpm build avant
```

Un push sur `main` met le site en ligne une fois les tests passés
(`.github/workflows/ci.yml`). À la main : `pnpm build && pnpm exec wrangler deploy`.

## Où sont les choses

- `src/content.ts` : tous les textes, dans les deux langues. Un texte changé d'un
  côté se change de l'autre.
  Dans les textes de `stack` et `certs`, `*mot*` ressort et `_mot_` est en couleur.
- `src/components/Logos.tsx` : chaque logo, dessiné une fois, rappelé avec `<use>`.
  En ajouter un : un `<symbol id="logo-…">` ici, une ligne dans `STACK`.
- `src/components/Home.tsx` : la page. `Document.tsx` : `<html>`, métadonnées,
  données structurées.
- `src/app/(fr)` et `src/app/en` : deux layouts racines, pour que `lang` soit juste.
  `global-not-found.tsx` : la 404, dans les deux langues.
- `src/app/globals.css` : couleurs, filets, boutons et toutes les animations.
- `public/_headers`, `public/_redirects` : lus par Cloudflare, ignorés par `pnpm dev`.

## Règles

- **Aucun JavaScript côté visiteur.** `scripts/clean-html.ts` retire celui de Next
  des pages exportées, et la CSP bloque les scripts. Un `"use client"` marcherait
  donc avec `pnpm dev` et pas en ligne. Chercher d'abord en CSS ou en HTML
  (`<details>`) ; sinon, retirer cette étape du build et ouvrir la CSP.
- **Moins de 80 Kio au total** (71 aujourd'hui). `e2e/site.spec.ts` le mesure.
- **Le nom change de police lettre par lettre.** Grid, Circle, Triangle et Line ne
  contiennent que les lettres de « florin cuzeac ». Square est la police du site,
  réduite au latin.
- **`public/sw.js` doit rester.** Il désinstalle le service worker de l'ancien site
  chez les visiteurs qui l'ont encore. Sans lui, ils garderaient les vieilles pages.
- **Les liens `mailto:` sont entourés de `<!--email_off-->`** au build : sinon
  Cloudflare les brouille et compte sur un script pour les rétablir.
- `public/og.png` est une capture du haut de la page : à refaire si elle change.
- **Pas de `includeSubDomains` dans `_headers`.** L'option forcerait le HTTPS
  sur tous les sous-domaines, pour deux ans, alors que ce site n'est pas seul dessus.
- Pas de numéro de téléphone sur le site.
