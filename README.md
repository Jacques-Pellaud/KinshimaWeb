# Kinshima Web

Site Kinshima basé sur Next.js 16, React 19 et TypeScript. Le projet présente les univers, les projets, la Ligue Kinshima, ses clans, ses Ordres, ses Hérauts, ses guerriers au Médaillon, Indraz, la Compagnie Kinyobi et le Hugen.

Le site utilise des routes statiques, un système visuel commun et des composants réutilisés pour le cadre, la navigation, les images, les titres de section et les liens.

## Prérequis

* Node.js 24
* npm

## Lancer en développement

```powershell
npm ci
npm run dev
```

Ouvrir ensuite http://localhost:3000.

## Vérifier le projet

```powershell
npm run lint
npm run typecheck
npm run build
```

La commande complète `npm run check` exécute le lint, TypeScript puis le build de production.

## Export statique

Next.js génère le site avec `output: "export"` en environnement de production. Les routes sont déclarées dans `src/components/sites/kinshima/kinshima-pages.ts` et générées dynamiquement par `src/app/[...slug]/page.tsx`.

Les paramètres statiques correspondent à des chemins déjà connus. Les routes avec accents doivent aussi être testées encodées et décodées.

## Architecture principale

* `src/app/` : pages Next.js, métadonnées et génération statique.
* `src/components/sites/kinshima/KinshimaChrome.tsx` : en-tête, navigation, pied de page, accès mobile et dialogue de contact.
* `src/components/sites/kinshima/KinshimaSubpages.tsx` : contenu et composants des pages Kinshima.
* `src/components/sites/kinshima/kinshima-pages.ts` : titres, routes, clans et Ordres.
* `src/components/sites/kinshima/page-image-manifest.json` : manifeste des images disponibles par route.
* `src/components/sites/kinshima/kinshima.css` : variables globales, navigation, polices et fondations visuelles.
* `src/components/sites/kinshima/kinshima-subpages.css` : mise en page et styles propres aux sous-pages.
* `public/sites/kinshima/` : polices, logos, fonds et images du site.

## Direction artistique globale

L’identité de Kinshima combine une esthétique médiévale et narrative avec une interface moderne.

* Typographie d’affichage : police Kinshima Display.
* Typographie courante : police Kinshima Light.
* Bleu principal : `#123f70`.
* Bleu vif : `#1d78bd`.
* Bleu pâle : `#dceaf3`.
* Encre : `#18232b`.
* Fond papier : `#fbfaf7`.
* Fond papier profond : `#f0ece5`.
* Dégradés bleus légers, blancs translucides et ombres discrètes pour moderniser les blocs.
* Coins arrondis de 14 à 18 px sur les cartes et médias lorsqu’ils font partie de la même famille visuelle.
* Images en `object-fit: cover`, avec ratios réservés par `aspect-ratio`.
* Titres centrés ou alignés selon la hiérarchie de la page, jamais avec des dimensions fixes fragiles.
* Grilles CSS adaptatives, espacements fluides et alignement automatique des cartes.

La DA doit rester sobre, lisible et inspirée des univers d’arts martiaux narratifs. Éviter les ombres fortes, les bordures décoratives lourdes et les changements arbitraires de typographie.

## Couleurs des clans

Les cartes de groupes utilisent les couleurs suivantes :

* Gris : `#aeb4bd`
* Or : `#d7ad4c`
* Vert : `#85b85e`
* Bleu : `#8ebfe2`
* Rouge : `#e77b84`

Ces couleurs servent notamment aux Doyens et aux Guerriers au Médaillon lorsqu’ils sont répartis par famille de couleur.