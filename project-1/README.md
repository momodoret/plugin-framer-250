# Projet 1 — Fermo Portfolio (méthode Unframer CLI)

Reproduction fidèle de [fermo.framer.website](https://fermo.framer.website/) en **assemblant les composants Framer** téléchargés via le CLI [Unframer](https://github.com/remorses/unframer).

## Méthode

```bash
# Application d'exemple générée
npx unframer example-app 62c8686b3dce71c7

# (re)Synchroniser les composants depuis Framer
npm run framer        # = unframer 62c8686b3dce71c7 --outDir src/framer
```

Les composants générés vivent dans [`src/framer/`](./src/framer) et **ne sont jamais modifiés à la main**
(règle Unframer). La page est assemblée dans [`src/App.tsx`](./src/App.tsx) ; la mise en page et la
typographie des sections *Hero* / *Experience* (qui sont du contenu de page dans Framer, pas des composants)
sont reconstruites dans [`src/site.css`](./src/site.css) à partir du design système exact du site
(tokens, presets de texte, couleurs, breakpoints).

## Composants Unframer assemblés

| Section | Composant(s) |
|---------|--------------|
| Navigation flottante (gauche) | `navigation` (variantes `Navigation` / `Navigation mobile`) |
| Dynamic Island (haut) | `dynamic-info` (avatar, nom, météo live, disponibilité) |
| Hero — CTA | `button` (`Primary` / `Scondary`) + icônes Phosphor inline |
| Séparateurs | `page-divider` |
| Experience — CTA | `button` |
| Works | `cms-button` (titre « Work's ») + `mac-mockup` |
| Footer | `footer` (variantes `Phone` / `Tablet` / `Desktop` / `Desktop L`) |

## Lancer

```bash
bun install      # ou npm install
bun run dev      # http://localhost:5173
bun run build    # build de production
```

## Breakpoints

Mobile `< 768px` (nav en barre d'icônes), Tablette `768–1199px`, Desktop `1200–1479px`,
Large `≥ 1480px` (réf. des captures, colonne ~960px).

## Notes de fidélité

- Le composant `dynamic-info` récupère la météo en temps réel et anime l'îlot entre l'état compact
  (nom + heure) et étendu (météo + « Available »), comme l'original.
- Le label des boutons `Scondary` est forcé en gris (`rgba(5,5,5,.6)`) : l'override de couleur de la
  variante Framer ne se propage pas via le runtime (limitation connue du runtime exporté).
- Le panneau de libellés de la navigation est masqué au repos et révélé au survol pour retrouver
  l'état « pilule de numéros » par défaut du site.
